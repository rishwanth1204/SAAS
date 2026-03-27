import { Router } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Student from '../models/Student.js';
import Appointment from '../models/Appointment.js';
import Announcement from '../models/Announcement.js';
import { protect, authorize } from '../middleware/auth.js';

const sign = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
const getAiApiKey = () => process.env.GROQ_API_KEY || process.env.XAI_API_KEY || process.env.GROK_API_KEY;
const isGroqKey = (apiKey) => Boolean(apiKey?.startsWith('gsk_'));
const getAiProvider = (apiKey) => (isGroqKey(apiKey) ? 'groq' : 'xai');
const getAiApiBase = (apiKey) => {
  if (process.env.AI_API_BASE_URL) return process.env.AI_API_BASE_URL;
  return isGroqKey(apiKey) ? 'https://api.groq.com/openai/v1' : 'https://api.x.ai/v1';
};
const getAiModelCandidates = (apiKey) => {
  const models = isGroqKey(apiKey)
    ? (process.env.GROQ_MODEL_CANDIDATES || process.env.GROQ_MODEL || 'llama-3.1-8b-instant,llama-3.3-70b-versatile')
    : (process.env.GROK_MODEL_CANDIDATES || process.env.GROK_MODEL || 'grok-2-latest,grok-beta');

  return models
    .split(',')
    .map((model) => model.trim())
    .filter(Boolean);
};
let aiProviderCooldownUntil = 0;

const sanitizeAiText = (text) => text.replace(/^```json\s*/i, '').replace(/\s*```$/i, '').trim();
const getCooldownMs = (error) => {
  if (error?.status === 429) {
    const retryMatch = String(error.message || '').match(/retry in\s+(\d+(?:\.\d+)?)s/i);
    if (retryMatch) return Math.ceil(Number(retryMatch[1]) * 1000);
    return 60 * 1000;
  }

  if (error?.status === 404) return 30 * 60 * 1000;
  return 5 * 60 * 1000;
};

const shouldUseExternalAi = () => Boolean(getAiApiKey()) && Date.now() >= aiProviderCooldownUntil;

const buildAcademicContext = async (user) => {
  const announcements = await Announcement.find({
    isActive: true,
    $or: [{ targetRole: 'all' }, { targetRole: user.role }],
    $and: [{ $or: [{ expiresAt: null }, { expiresAt: { $gte: new Date() } }] }],
  })
    .select('title priority createdAt')
    .sort({ createdAt: -1 })
    .limit(3)
    .lean();

  if (user.role !== 'student') {
    return { announcements };
  }

  const student = await Student.findOne({ user: user._id })
    .populate('advisor', 'name email')
    .lean();

  const appointments = await Appointment.find({ student: user._id })
    .populate('advisor', 'name email')
    .sort({ date: 1 })
    .limit(5)
    .lean();

  return { student, appointments, announcements };
};

const generateAiResponse = async (message, user, context) => {
  if (!shouldUseExternalAi()) {
    const error = new Error('AI service unavailable. Please check AI API key/quota.');
    error.statusCode = 503;
    throw error;
  }

  const aiApiKey = getAiApiKey();
  const aiProvider = getAiProvider(aiApiKey);
  const aiApiBase = getAiApiBase(aiApiKey);
  const aiModelCandidates = getAiModelCandidates(aiApiKey);

  const safeContext = JSON.stringify({
    role: user.role,
    student: context.student ? {
      major: context.student.major,
      minor: context.student.minor,
      year: context.student.year,
      expectedGraduation: context.student.expectedGraduation,
      gpa: context.student.gpa,
      totalCredits: context.student.totalCredits,
      requiredCredits: context.student.requiredCredits,
      academicStanding: context.student.academicStanding,
      advisor: context.student.advisor ? { name: context.student.advisor.name, email: context.student.advisor.email } : null,
      courses: (context.student.courses || []).map((course) => ({
        code: course.code,
        name: course.name,
        credits: course.credits,
        grade: course.grade,
        semester: course.semester,
        year: course.year,
        status: course.status,
      })),
    } : null,
    appointments: (context.appointments || []).map((appointment) => ({
      date: appointment.date,
      type: appointment.type,
      status: appointment.status,
      advisor: appointment.advisor?.name || null,
    })),
    announcements: (context.announcements || []).map((announcement) => ({
      title: announcement.title,
      priority: announcement.priority,
      createdAt: announcement.createdAt,
    })),
  }, null, 2);

  const prompt = `You are an AI Academic Assistant for a university.
The user talking to you is named ${user.name} and their role is ${user.role}.
Use the academic context below to make your answer specific and practical.
If data is missing, say so plainly and give the best next step.
Respond strictly in JSON format with two keys:
1. "content": A warm, helpful string containing your response to the user's message. Use markdown for formatting.
2. "suggestions": An array of 2-4 short string suggestions for what the user could ask next. Do not include markdown json code blocks (e.g. no \`\`\`json). Just return the raw JSON object.

Academic context:
${safeContext}

User message: ${message}`;

  let lastError;

  for (const modelName of aiModelCandidates) {
    try {
      const response = await fetch(`${aiApiBase}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${aiApiKey}`,
        },
        body: JSON.stringify({
          model: modelName,
          messages: [
            {
              role: 'system',
              content: 'You are a helpful academic advisory assistant. Always answer with a valid JSON object that has keys "content" and "suggestions".',
            },
            { role: 'user', content: prompt },
          ],
          temperature: 0.4,
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        const apiError = new Error(payload?.error?.message || payload?.message || `AI request failed with ${response.status}`);
        apiError.status = response.status;
        throw apiError;
      }

      const rawContent = payload?.choices?.[0]?.message?.content;
      const text = sanitizeAiText(typeof rawContent === 'string' ? rawContent : JSON.stringify(rawContent || ''));

      try {
        const parsed = JSON.parse(text);
        if (typeof parsed?.content === 'string') {
          const nested = parsed.content.trim();
          if (nested.startsWith('{') && nested.endsWith('}')) {
            try {
              const nestedParsed = JSON.parse(nested);
              if (nestedParsed?.content) {
                return {
                  content: nestedParsed.content,
                  suggestions: Array.isArray(nestedParsed.suggestions)
                    ? nestedParsed.suggestions
                    : (Array.isArray(parsed.suggestions) ? parsed.suggestions : []),
                };
              }
            } catch {
              // Keep original parsed payload when nested content is not valid JSON
            }
          }
        }
        return {
          content: parsed?.content || text,
          suggestions: Array.isArray(parsed?.suggestions) ? parsed.suggestions : [],
        };
      } catch (parseError) {
        console.error(`Failed to parse AI response from ${modelName}:`, text);
        return {
          content: text,
          suggestions: [],
        };
      }
    } catch (error) {
      lastError = error;
      aiProviderCooldownUntil = Date.now() + getCooldownMs(error);
      console.warn(`AI provider ${aiProvider}, model ${modelName} failed:`, error.message || error);
    }
  }

  console.error('AI provider unavailable:', lastError);
  const error = new Error('AI service unavailable. Please check AI API key/quota.');
  error.statusCode = 503;
  throw error;
};

// ── Auth ──────────────────────────────────────────────────
export const authRouter = Router();

authRouter.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, role, studentId, major } = req.body;
    if (await User.findOne({ email }))
      return res.status(400).json({ success: false, message: 'Email already registered' });
    const user = await User.create({ name, email, password, role: role || 'student' });
    if (user.role === 'student') {
      try {
        await Student.create({ user: user._id, studentId: studentId || `STU${Date.now()}`, major: major || '' });
      } catch (studentErr) {
        // Rollback user creation if student profile fails
        await User.findByIdAndDelete(user._id);
        throw studentErr;
      }
    }
    res.status(201).json({ success: true, token: sign(user._id), data: user });
  } catch (err) { next(err); }
});

authRouter.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ success: false, message: 'Email and password required' });
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    res.json({ success: true, token: sign(user._id), data: user.toJSON() });
  } catch (err) { next(err); }
});

authRouter.get('/me', protect, (req, res) => res.json({ success: true, data: req.user }));

authRouter.put('/update-password', protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('+password');
    if (!(await user.comparePassword(req.body.currentPassword)))
      return res.status(401).json({ success: false, message: 'Current password incorrect' });
    user.password = req.body.newPassword;
    await user.save();
    res.json({ success: true, message: 'Password updated' });
  } catch (err) { next(err); }
});

// ── Students ──────────────────────────────────────────────
export const studentRouter = Router();

studentRouter.get('/', protect, authorize('advisor', 'admin'), async (req, res, next) => {
  try {
    const students = await Student.find().populate('user', 'name email').populate('advisor', 'name email');
    res.json({ success: true, data: students });
  } catch (err) { next(err); }
});

studentRouter.get('/me', protect, authorize('student'), async (req, res, next) => {
  try {
    const s = await Student.findOne({ user: req.user._id })
      .populate('user', 'name email createdAt')
      .populate('advisor', 'name email');
    if (!s) return res.status(404).json({ success: false, message: 'Profile not found' });
    res.json({ success: true, data: s });
  } catch (err) { next(err); }
});

studentRouter.put('/me', protect, authorize('student'), async (req, res, next) => {
  try {
    const allowed = ['major', 'minor', 'phone', 'address', 'notes', 'expectedGraduation'];
    const updates = {};
    allowed.forEach((k) => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });
    const s = await Student.findOneAndUpdate({ user: req.user._id }, updates, { new: true })
      .populate('user', 'name email').populate('advisor', 'name email');
    res.json({ success: true, data: s });
  } catch (err) { next(err); }
});

studentRouter.get('/:id', protect, async (req, res, next) => {
  try {
    const s = await Student.findById(req.params.id).populate('user', 'name email').populate('advisor', 'name email');
    if (!s) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: s });
  } catch (err) { next(err); }
});

studentRouter.put('/:id', protect, authorize('advisor', 'admin'), async (req, res, next) => {
  try {
    const s = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('user', 'name email').populate('advisor', 'name email');
    res.json({ success: true, data: s });
  } catch (err) { next(err); }
});

studentRouter.post('/:id/courses', protect, async (req, res, next) => {
  try {
    const s = await Student.findById(req.params.id);
    if (!s) return res.status(404).json({ success: false, message: 'Not found' });
    s.courses.push(req.body);
    s.calculateStats();
    await s.save();
    res.status(201).json({ success: true, data: s });
  } catch (err) { next(err); }
});

studentRouter.put('/:id/courses/:cid', protect, async (req, res, next) => {
  try {
    const s = await Student.findById(req.params.id);
    const course = s?.courses.id(req.params.cid);
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
    Object.assign(course, req.body);
    s.calculateStats();
    await s.save();
    res.json({ success: true, data: s });
  } catch (err) { next(err); }
});

studentRouter.delete('/:id/courses/:cid', protect, async (req, res, next) => {
  try {
    const s = await Student.findById(req.params.id);
    s?.courses.pull(req.params.cid);
    s?.calculateStats();
    await s?.save();
    res.json({ success: true, data: s });
  } catch (err) { next(err); }
});

// ── Appointments ──────────────────────────────────────────
export const appointmentRouter = Router();

appointmentRouter.get('/', protect, async (req, res, next) => {
  try {
    const filter = req.user.role === 'student' ? { student: req.user._id }
      : req.user.role === 'advisor' ? { advisor: req.user._id }
        : {};
    const appts = await Appointment.find(filter)
      .populate('student', 'name email')
      .populate('advisor', 'name email')
      .sort({ date: 1 });
    res.json({ success: true, data: appts });
  } catch (err) { next(err); }
});

appointmentRouter.post('/', protect, async (req, res, next) => {
  try {
    const { advisor, date, type, notes, duration, location, meetingLink } = req.body;
    const student = req.user.role === 'student' ? req.user._id : req.body.student;
    const appt = await Appointment.create({ student, advisor, date: new Date(date), type, notes, duration, location, meetingLink });
    await appt.populate(['student', 'advisor'], 'name email');
    res.status(201).json({ success: true, data: appt });
  } catch (err) { next(err); }
});

appointmentRouter.put('/:id', protect, async (req, res, next) => {
  try {
    const appt = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('student', 'name email').populate('advisor', 'name email');
    if (!appt) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: appt });
  } catch (err) { next(err); }
});

appointmentRouter.delete('/:id', protect, async (req, res, next) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Cancelled' });
  } catch (err) { next(err); }
});

// ── Advisors ──────────────────────────────────────────────
export const advisorRouter = Router();

advisorRouter.get('/', protect, async (req, res, next) => {
  try {
    const advisors = await User.find({ role: 'advisor', isActive: true }).select('name email');
    res.json({ success: true, data: advisors });
  } catch (err) { next(err); }
});

// ── Announcements ─────────────────────────────────────────
export const announcementRouter = Router();

announcementRouter.get('/', protect, async (req, res, next) => {
  try {
    const announcements = await Announcement.find({
      isActive: true,
      $or: [{ targetRole: 'all' }, { targetRole: req.user.role }],
      $and: [{ $or: [{ expiresAt: null }, { expiresAt: { $gte: new Date() } }] }],
    }).populate('author', 'name').sort({ createdAt: -1 });
    res.json({ success: true, data: announcements });
  } catch (err) { next(err); }
});

announcementRouter.post('/', protect, authorize('advisor', 'admin'), async (req, res, next) => {
  try {
    const ann = await Announcement.create({ ...req.body, author: req.user._id });
    res.status(201).json({ success: true, data: ann });
  } catch (err) { next(err); }
});

announcementRouter.delete('/:id', protect, authorize('advisor', 'admin'), async (req, res, next) => {
  try {
    await Announcement.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true });
  } catch (err) { next(err); }
});

// ── AI Assistant ──────────────────────────────────────────
export const aiRouter = Router();

aiRouter.post('/chat', protect, async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message?.trim()) {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    const context = await buildAcademicContext(req.user);
    const aiResponse = await generateAiResponse(message.trim(), req.user, context);
    res.json({ success: true, data: aiResponse });
  } catch (err) { next(err); }
});

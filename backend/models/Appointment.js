import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  student:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  advisor:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date:        { type: Date, required: true },
  duration:    { type: Number, default: 30 },
  type:        { type: String, enum: ['academic-planning','course-selection','graduation-check','general-advising','career-counseling'], default: 'general-advising' },
  status:      { type: String, enum: ['pending','confirmed','completed','cancelled'], default: 'pending' },
  notes:       { type: String, default: '' },
  meetingLink: { type: String, default: '' },
  location:    { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model('Appointment', appointmentSchema);

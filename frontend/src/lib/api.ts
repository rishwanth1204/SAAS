// API client — connects the existing UI to the MongoDB backend
// No component files are modified

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('saas_token');

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

// ── Auth ─────────────────────────────────────────────────
export const authApi = {
  login: (email: string, password: string) =>
    request<{ success: boolean; token: string; data: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  register: (body: RegisterPayload) =>
    request<{ success: boolean; token: string; data: User }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  me: () => request<{ success: boolean; data: User }>('/auth/me'),
  updatePassword: (currentPassword: string, newPassword: string) =>
    request('/auth/update-password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),
};

// ── Student profile ───────────────────────────────────────
export const studentApi = {
  getMe: () => request<{ success: boolean; data: StudentProfile }>('/students/me'),
  updateMe: (body: Partial<StudentProfile>) =>
    request<{ success: boolean; data: StudentProfile }>('/students/me', {
      method: 'PUT',
      body: JSON.stringify(body),
    }),
  addCourse: (studentId: string, course: Partial<Course>) =>
    request(`/students/${studentId}/courses`, {
      method: 'POST',
      body: JSON.stringify(course),
    }),
  updateCourse: (studentId: string, courseId: string, data: Partial<Course>) =>
    request(`/students/${studentId}/courses/${courseId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteCourse: (studentId: string, courseId: string) =>
    request(`/students/${studentId}/courses/${courseId}`, { method: 'DELETE' }),
};

// ── Appointments ──────────────────────────────────────────
export const appointmentApi = {
  getAll: () => request<{ success: boolean; data: Appointment[] }>('/appointments'),
  create: (body: NewAppointment) =>
    request<{ success: boolean; data: Appointment }>('/appointments', {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  update: (id: string, body: Partial<Appointment>) =>
    request(`/appointments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    }),
  cancel: (id: string) => request(`/appointments/${id}`, { method: 'DELETE' }),
};

// ── Announcements ─────────────────────────────────────────
export const announcementApi = {
  getAll: () => request<{ success: boolean; data: Announcement[] }>('/announcements'),
};

// ── Advisors ──────────────────────────────────────────────
export const advisorApi = {
  getAll: () => request<{ success: boolean; data: User[] }>('/advisors'),
};

// ── AI ────────────────────────────────────────────────────
export const aiApi = {
  chat: (message: string) =>
    request<{ success: boolean; data: { content: string; suggestions?: string[] } }>('/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ message }),
    }),
};

// ── Token helpers ─────────────────────────────────────────
export const setToken = (t: string) => localStorage.setItem('saas_token', t);
export const clearToken = () => localStorage.removeItem('saas_token');

// ── Types ─────────────────────────────────────────────────
export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'student' | 'advisor' | 'admin';
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role?: string;
  studentId?: string;
  major?: string;
}

export interface Course {
  _id: string;
  code: string;
  name: string;
  credits: number;
  grade: string;
  semester: string;
  year: number;
  status: 'completed' | 'in-progress' | 'planned' | 'dropped';
}

export interface StudentProfile {
  _id: string;
  user: User;
  studentId: string;
  major: string;
  minor: string;
  year: number;
  expectedGraduation: string;
  advisor: User | null;
  gpa: number;
  totalCredits: number;
  requiredCredits: number;
  courses: Course[];
  academicStanding: string;
  phone: string;
  address: string;
  notes: string;
}

export interface Appointment {
  _id: string;
  student: User;
  advisor: User;
  date: string;
  duration: number;
  type: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  meetingLink?: string;
  location?: string;
}

export interface NewAppointment {
  advisor: string;
  date: string;
  type: string;
  notes?: string;
  duration?: number;
}

export interface Announcement {
  _id: string;
  title: string;
  content: string;
  author: { name: string };
  priority: string;
  targetRole: string;
  createdAt: string;
}

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Student from './models/Student.js';
import Appointment from './models/Appointment.js';
import Announcement from './models/Announcement.js';

dotenv.config();

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB…');

  await User.deleteMany({});
  await Student.deleteMany({});
  await Appointment.deleteMany({});
  await Announcement.deleteMany({});

  // Admin
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@university.edu',
    password: 'password123',
    role: 'admin',
  });

  // Advisors — match names used in the original UI components
  const advisor = await User.create({
    name: 'Dr. Robert Anderson',
    email: 'r.anderson@university.edu',
    password: 'password123',
    role: 'advisor',
  });

  // Student user — matches the hardcoded "Sarah Johnson" in the original UI
  const studentUser = await User.create({
    name: 'Sarah Johnson',
    email: 'sarah.johnson@student.edu',
    password: 'password123',
    role: 'student',
  });

  // Student profile with the same courses shown in the original Courses component
  const studentProfile = await Student.create({
    user: studentUser._id,
    studentId: '2024-CS-1234',
    major: 'Computer Science',
    minor: 'Mathematics',
    year: 3,
    expectedGraduation: 'Spring 2027',
    advisor: advisor._id,
    academicStanding: 'good',
    requiredCredits: 120,
    phone: '(555) 123-4567',
    address: '123 College Street, Apt 4B',
    courses: [
      { code: 'CS 301', name: 'Data Structures',   credits: 3, grade: 'A-', semester: 'Spring', year: 2026, status: 'in-progress' },
      { code: 'CS 305', name: 'Database Systems',  credits: 4, grade: 'A',  semester: 'Spring', year: 2026, status: 'in-progress' },
      { code: 'CS 320', name: 'Web Development',   credits: 3, grade: 'A+', semester: 'Spring', year: 2026, status: 'in-progress' },
      { code: 'CS 340', name: 'Algorithms',        credits: 3, grade: 'B+', semester: 'Spring', year: 2026, status: 'in-progress' },
      { code: 'CS 350', name: 'Operating Systems', credits: 4, grade: 'A',  semester: 'Spring', year: 2026, status: 'in-progress' },
      { code: 'CS 201', name: 'Data Structures I', credits: 3, grade: 'A',  semester: 'Fall',   year: 2025, status: 'completed' },
      { code: 'CS 210', name: 'Discrete Math',     credits: 3, grade: 'B+', semester: 'Fall',   year: 2025, status: 'completed' },
      { code: 'MATH 201', name: 'Calculus II',     credits: 4, grade: 'A-', semester: 'Fall',   year: 2025, status: 'completed' },
    ],
  });
  studentProfile.calculateStats();
  await studentProfile.save();

  // Appointments — match topics shown in the original Appointments/Advisor components
  await Appointment.insertMany([
    {
      student: studentUser._id,
      advisor: advisor._id,
      date: new Date('2026-02-10T14:30:00'),
      duration: 30,
      type: 'course-selection',
      status: 'confirmed',
      notes: 'Bring current transcript and list of desired courses',
      location: 'Building E, Room 305',
    },
    {
      student: studentUser._id,
      advisor: advisor._id,
      date: new Date('2026-02-24T11:00:00'),
      duration: 30,
      type: 'career-counseling',
      status: 'pending',
      meetingLink: 'https://meet.university.edu/advisor-meeting',
    },
    {
      student: studentUser._id,
      advisor: advisor._id,
      date: new Date('2026-01-20T15:00:00'),
      duration: 30,
      type: 'academic-planning',
      status: 'completed',
      notes: 'Discussed GPA improvement strategies',
      location: 'Building E, Room 305',
    },
    {
      student: studentUser._id,
      advisor: advisor._id,
      date: new Date('2026-01-10T10:00:00'),
      duration: 30,
      type: 'general-advising',
      status: 'completed',
      meetingLink: 'https://meet.university.edu/advisor-meeting',
    },
  ]);

  // Announcements
  await Announcement.insertMany([
    {
      title: 'Fall 2026 Registration Opens Soon',
      content: 'Fall 2026 registration begins on February 17 at 9:00 AM. Meet with your advisor before selecting courses.',
      author: admin._id,
      priority: 'high',
      targetRole: 'all',
    },
    {
      title: 'Advising Week: Feb 17–21',
      content: 'Extended walk-in advising hours available during advising week. No appointment required.',
      author: advisor._id,
      priority: 'normal',
      targetRole: 'student',
    },
    {
      title: 'Spring Career Fair — Feb 18',
      content: 'Spring Career Fair is on February 18. Register now to secure your spot and connect with top employers.',
      author: admin._id,
      priority: 'normal',
      targetRole: 'student',
    },
  ]);

  console.log('\n✅ Seed complete!\n');
  console.log('Login credentials:');
  console.log('  Student: sarah.johnson@student.edu / password123');
  console.log('  Advisor: r.anderson@university.edu / password123');
  console.log('  Admin:   admin@university.edu      / password123\n');

  await mongoose.disconnect();
};

seed().catch(console.error);

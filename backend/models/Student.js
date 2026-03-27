import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  code:     { type: String, required: true },
  name:     { type: String, required: true },
  credits:  { type: Number, required: true },
  grade:    { type: String, default: '' },
  semester: { type: String, default: '' },
  year:     { type: Number },
  status:   { type: String, enum: ['completed', 'in-progress', 'planned', 'dropped'], default: 'planned' },
});

const studentSchema = new mongoose.Schema({
  user:               { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  studentId:          { type: String, required: true, unique: true },
  major:              { type: String, default: '' },
  minor:              { type: String, default: '' },
  year:               { type: Number, default: 1 },
  expectedGraduation: { type: String, default: '' },
  advisor:            { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  gpa:                { type: Number, default: 0 },
  totalCredits:       { type: Number, default: 0 },
  requiredCredits:    { type: Number, default: 120 },
  courses:            [courseSchema],
  academicStanding:   { type: String, default: 'good' },
  phone:              { type: String, default: '' },
  address:            { type: String, default: '' },
  notes:              { type: String, default: '' },
}, { timestamps: true });

const GP = { 'A+': 4.0, A: 4.0, 'A-': 3.7, 'B+': 3.3, B: 3.0, 'B-': 2.7, 'C+': 2.3, C: 2.0, 'C-': 1.7, D: 1.0, F: 0.0 };

studentSchema.methods.calculateStats = function () {
  const done = this.courses.filter((c) => c.status === 'completed' && GP[c.grade] !== undefined);
  const credits = done.reduce((s, c) => s + c.credits, 0);
  const points  = done.reduce((s, c) => s + GP[c.grade] * c.credits, 0);
  this.gpa = credits > 0 ? Math.round((points / credits) * 100) / 100 : 0;
  this.totalCredits = credits;
};

export default mongoose.model('Student', studentSchema);

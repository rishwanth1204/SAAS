import mongoose from 'mongoose';

const announcementSchema = new mongoose.Schema({
  title:      { type: String, required: true },
  content:    { type: String, required: true },
  author:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  targetRole: { type: String, enum: ['all','student','advisor'], default: 'all' },
  priority:   { type: String, enum: ['low','normal','high','urgent'], default: 'normal' },
  isActive:   { type: Boolean, default: true },
  expiresAt:  { type: Date, default: null },
}, { timestamps: true });

export default mongoose.model('Announcement', announcementSchema);

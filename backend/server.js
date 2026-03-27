import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { authRouter, studentRouter, appointmentRouter, advisorRouter, announcementRouter, aiRouter } from './routes/index.js';

dotenv.config();
connectDB();

const app = express();

const defaultAllowedOrigins = ['http://localhost:3000', 'http://localhost:5173'];
const envOrigins = (process.env.CLIENT_URLS || process.env.CLIENT_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowedOrigins = [...new Set([...defaultAllowedOrigins, ...envOrigins])];

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('CORS blocked: origin not allowed'));
  },
  credentials: true,
}));
app.use(express.json());
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'));

app.get('/api/health', (_, res) => res.json({ success: true, message: 'API running' }));
app.use('/api/auth', authRouter);
app.use('/api/students', studentRouter);
app.use('/api/appointments', appointmentRouter);
app.use('/api/advisors', advisorRouter);
app.use('/api/announcements', announcementRouter);
app.use('/api/ai', aiRouter);

// Global error handler
app.use((err, req, res, next) => {
  console.error('API Error:', err);
  const status = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    message = `${field} already exists`;
  }
  if (err.name === 'ValidationError') {
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  }
  res.status(status).json({ success: false, message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));

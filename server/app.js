import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import { seedDemoUsers } from './seedDemoUsers.js';
import authRoutes from './routes/authRoutes.js';

const app = express();

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        origin === 'http://localhost:5175' ||
        origin === process.env.CLIENT_URL ||
        origin.endsWith('.vercel.app')
      ) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, status: 'PlacementOS API running' });
});

// Ensure DB connection is ready on serverless invocations (Vercel)
app.use('/api/auth', async (req, res, next) => {
  try {
    await connectDB();
    await seedDemoUsers();
    next();
  } catch (err) {
    console.error('Database connection error:', err.message);
    res.status(500).json({
      success: false,
      message: 'Database connection failed. Check MONGO_URI and Atlas Network Access.',
    });
  }
});

// Auth & progress routes
app.use('/api/auth', authRoutes);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API route not found' });
});

export default app;

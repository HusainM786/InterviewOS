import express from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

function signToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      college,
      graduationYear,
      branch,
      targetCompanies,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required.',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      college: college || 'Your College Name',
      graduationYear: graduationYear || '2026 Batch',
      branch: branch || 'Computer Science & Engineering',
      targetCompanies: Array.isArray(targetCompanies)
        ? targetCompanies
        : ['TCS', 'Infosys', 'Amazon', 'Wipro'],
    });

    const token = signToken(user._id);
    return res.status(201).json({
      success: true,
      token,
      user: user.toSafeObject(),
    });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ success: false, message: 'Server error during registration.' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const token = signToken(user._id);
    return res.json({
      success: true,
      token,
      user: user.toSafeObject(),
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ success: false, message: 'Server error during login.' });
  }
});

// GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  return res.json({
    success: true,
    user: req.user,
  });
});

// PUT /api/auth/profile
router.put('/profile', protect, async (req, res) => {
  try {
    const allowedFields = [
      'name',
      'email',
      'college',
      'graduationYear',
      'branch',
      'targetCompanies',
    ];

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    if (req.body.email !== undefined) {
      const normalizedEmail = String(req.body.email).toLowerCase().trim();
      if (normalizedEmail !== user.email) {
        const duplicate = await User.findOne({ email: normalizedEmail });
        if (duplicate) {
          return res.status(409).json({ success: false, message: 'Email is already in use.' });
        }
        user.email = normalizedEmail;
      }
    }

    for (const field of allowedFields) {
      if (field !== 'email' && req.body[field] !== undefined) {
        user[field] = req.body[field];
      }
    }

    await user.save();
    return res.json({
      success: true,
      user: user.toSafeObject(),
    });
  } catch (err) {
    console.error('Profile update error:', err);
    return res.status(500).json({ success: false, message: 'Could not update profile.' });
  }
});

// PUT /api/auth/progress
router.put('/progress', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const mixedFields = [
      'savedCodeMap',
      'submissionsMap',
      'aptitudeProgress',
      'subjectQuizRecords',
    ];
    const directFields = [
      'solvedProblems',
      'testResults',
      'totalQuestionsSolved',
      'totalTestsCompleted',
      'currentStreak',
      'averageAccuracy',
    ];

    for (const field of mixedFields) {
      if (req.body[field] !== undefined) {
        user[field] = req.body[field];
        user.markModified(field);
      }
    }

    for (const field of directFields) {
      if (req.body[field] !== undefined) {
        user[field] = req.body[field];
      }
    }

    await user.save();
    return res.json({
      success: true,
      user: user.toSafeObject(),
    });
  } catch (err) {
    console.error('Progress sync error:', err);
    return res.status(500).json({ success: false, message: 'Could not sync progress.' });
  }
});

export default router;

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
    },
    college: {
      type: String,
      default: 'Your College Name',
      trim: true,
    },
    graduationYear: {
      type: String,
      default: '2026 Batch',
    },
    branch: {
      type: String,
      default: 'Computer Science & Engineering',
    },
    targetCompanies: {
      type: [String],
      default: ['TCS', 'Amazon', 'Infosys', 'Wipro'],
    },
    currentStreak: {
      type: Number,
      default: 0,
    },
    totalQuestionsSolved: {
      type: Number,
      default: 0,
    },
    totalTestsCompleted: {
      type: Number,
      default: 0,
    },
    averageAccuracy: {
      type: Number,
      default: 0,
    },
    solvedProblems: {
      type: [String],
      default: [],
    },
    savedCodeMap: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    submissionsMap: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    aptitudeProgress: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    testResults: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    subjectQuizRecords: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

// Hash password before saving (async Mongoose 9 hook: do not call next())
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

userSchema.methods.toSafeObject = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

export const User = mongoose.model('User', userSchema);

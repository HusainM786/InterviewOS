import mongoose from 'mongoose';

const cached = globalThis._mongooseCache || { conn: null, promise: null };
globalThis._mongooseCache = cached;

export async function connectDB() {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error('MONGO_URI is missing in environment variables');
  }

  if (uri.includes('YOUR_USER') || uri.includes('YOUR_PASSWORD')) {
    throw new Error(
      'Please replace YOUR_USER, YOUR_PASSWORD, and cluster URL in .env with your own MongoDB Atlas connection string.'
    );
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, { bufferCommands: false }).then((m) => {
      console.log(`MongoDB connected: ${m.connection.host}`);
      return m;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}

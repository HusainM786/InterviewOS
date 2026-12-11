import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';
import { seedDemoUsers } from './seedDemoUsers.js';

const PORT = process.env.PORT || 5002;

async function startServer() {
  try {
    await connectDB();
    await seedDemoUsers();

    app.listen(PORT, () => {
      console.log(`PlacementOS backend running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

startServer();

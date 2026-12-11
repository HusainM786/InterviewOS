import { User } from './models/User.js';

let demoSeeded = false;

export async function seedDemoUsers() {
  if (demoSeeded) return;

  const demoEmail = 'demo@placementos.dev';
  const exists = await User.findOne({ email: demoEmail });

  if (!exists) {
    await User.create({
      name: 'Demo Student',
      email: demoEmail,
      password: 'demo123456',
      college: 'Your College Name',
      graduationYear: '2026 Batch',
      branch: 'Computer Science & Engineering',
      targetCompanies: ['TCS', 'Amazon', 'Infosys', 'Wipro'],
    });
    console.log(`Seeded clean demo account: ${demoEmail}`);
  }

  demoSeeded = true;
}

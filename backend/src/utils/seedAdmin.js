const dotenv = require('dotenv');
const connectDB = require('../config/db');
const User = require('../models/User');

dotenv.config();

(async function run() {
  try {
    await connectDB();

    const name = process.env.ADMIN_NAME || 'Admin User';
    const email = process.env.ADMIN_EMAIL || 'admin@example.com';
    const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';

    let user = await User.findOne({ email });
    if (user) {
      console.log('Admin user already exists:', email);
      process.exit(0);
    }

    user = await User.create({ name, email, password, role: 'Admin' });
    console.log('Admin user created:', { id: user._id.toString(), email });
    process.exit(0);
  } catch (err) {
    console.error('Seed admin failed:', err);
    process.exit(1);
  }
})();

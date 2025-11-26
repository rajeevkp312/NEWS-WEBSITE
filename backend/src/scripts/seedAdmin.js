const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');

// Load environment variables
dotenv.config();

async function seedAdmin() {
  try {
    // Connect to MongoDB
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/anurag_blog';
    await mongoose.connect(uri);
    console.log('MongoDB connected for seeding');

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const adminName = process.env.ADMIN_NAME || 'Admin User';
    const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      console.log('Admin user already exists:', adminEmail);
      console.log('Admin details:', {
        name: existingAdmin.name,
        email: existingAdmin.email,
        role: existingAdmin.role
      });
      return;
    }

    // Create admin user
    const admin = new User({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      role: 'Admin',
      isVerified: true
    });

    await admin.save();
    console.log('Admin user created successfully:', adminEmail);
    console.log('Admin details:', {
      name: admin.name,
      email: admin.email,
      role: admin.role
    });
  } catch (error) {
    console.error('Error seeding admin:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Database connection closed');
  }
}

// Run if called directly
if (require.main === module) {
  seedAdmin();
}

module.exports = seedAdmin;

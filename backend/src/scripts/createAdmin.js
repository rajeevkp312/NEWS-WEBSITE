const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const createAdminUser = async () => {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/anurag_blog';
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@example.com' });
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists!');
      console.log('Email:', existingAdmin.email);
      console.log('Role:', existingAdmin.role);
      
      // Update to ensure it's verified and admin
      existingAdmin.role = 'Admin';
      existingAdmin.isVerified = true;
      existingAdmin.verificationOTP = undefined;
      existingAdmin.verificationOTPExpires = undefined;
      await existingAdmin.save();
      console.log('✅ Admin user updated and verified!');
    } else {
      // Create new admin user
      const adminUser = new User({
        name: 'Admin',
        email: 'admin@example.com',
        password: 'ChangeMe123!',
        role: 'Admin',
        isVerified: true, // Admin is pre-verified
      });

      await adminUser.save();
      console.log('✅ Admin user created successfully!');
    }

    console.log('\n📋 Admin Credentials:');
    console.log('Email: admin@example.com');
    console.log('Password: ChangeMe123!');
    console.log('\n⚠️  Please change the password after first login!');

    // Also create a regular test user if needed
    const existingUser = await User.findOne({ email: 'user@example.com' });
    if (!existingUser) {
      const testUser = new User({
        name: 'Test User',
        email: 'user@example.com',
        password: 'password123',
        role: 'User',
        isVerified: true,
      });
      await testUser.save();
      console.log('\n✅ Test user created!');
      console.log('Email: user@example.com');
      console.log('Password: password123');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
    process.exit(1);
  }
};

createAdminUser();

const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const updateUserPassword = async () => {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/anurag_blog';
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');

    const email = 'rajeevkumarpandit2002@gmail.com';
    const newPassword = '12345RJV';

    // Find user
    const user = await User.findOne({ email });
    
    if (!user) {
      console.log('❌ User not found!');
      process.exit(1);
    }

    console.log('📋 User found:');
    console.log('Name:', user.name);
    console.log('Email:', user.email);
    console.log('Role:', user.role);
    console.log('Verified:', user.isVerified);

    // Update password (this will trigger the pre-save hook to hash it)
    user.password = newPassword;
    user.isVerified = true; // Ensure verified
    user.role = 'Admin'; // Ensure admin role
    await user.save();

    console.log('\n✅ Password updated successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('Email:', email);
    console.log('Password:', newPassword);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

updateUserPassword();

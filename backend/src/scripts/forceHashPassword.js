const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const forceHashPassword = async () => {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/anurag_blog';
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');

    const email = 'rajeevkumarpandit2002@gmail.com';
    const plainPassword = '12345RJV';

    // Get the users collection directly (bypass Mongoose model)
    const db = mongoose.connection.db;
    const usersCollection = db.collection('users');

    // Find user
    const user = await usersCollection.findOne({ email });
    
    if (!user) {
      console.log('❌ User not found!');
      process.exit(1);
    }

    console.log('📋 User found:');
    console.log('Name:', user.name);
    console.log('Email:', user.email);
    console.log('Current Password (before):', user.password);

    // Hash password manually
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(plainPassword, salt);

    console.log('\n🔐 Hashed Password:', hashedPassword);

    // Update directly in database
    await usersCollection.updateOne(
      { email },
      { 
        $set: { 
          password: hashedPassword,
          isVerified: true,
          role: 'Admin'
        } 
      }
    );

    console.log('\n✅ Password hashed and updated successfully!');
    
    // Verify the update
    const updatedUser = await usersCollection.findOne({ email });
    console.log('\n📋 Updated Password:', updatedUser.password);
    
    // Test password match
    const isMatch = await bcrypt.compare(plainPassword, updatedUser.password);
    console.log('🔍 Password Match Test:', isMatch ? '✅ SUCCESS' : '❌ FAILED');

    console.log('\n📋 Login Credentials:');
    console.log('Email:', email);
    console.log('Password:', plainPassword);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

forceHashPassword();

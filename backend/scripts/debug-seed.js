const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

console.log('🚀 Starting debug seed script...');
console.log('Node.js version:', process.version);
console.log('Current directory:', process.cwd());

// Check environment variables
console.log('\n📋 Environment Check:');
console.log('MONGODB_URI exists:', !!process.env.MONGODB_URI);
console.log('MONGODB_URI length:', process.env.MONGODB_URI ? process.env.MONGODB_URI.length : 0);
console.log('First 50 chars:', process.env.MONGODB_URI ? process.env.MONGODB_URI.substring(0, 50) + '...' : 'N/A');

async function debugSeed() {
  console.log('\n🔍 Starting connection process...');
  
  try {
    console.log('Step 1: Attempting to connect to MongoDB...');
    
    const connection = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 20000
    });
    
    console.log('✅ Step 1 Complete: Connected to MongoDB');
    console.log('Database name:', connection.connection.name);
    console.log('Host:', connection.connection.host);
    console.log('Connection state:', mongoose.connection.readyState);
    
    console.log('\nStep 2: Testing database operations...');
    
    // Test basic operation
    const userCount = await User.countDocuments();
    console.log('✅ Step 2 Complete: Current user count:', userCount);
    
    console.log('\nStep 3: Creating a test user...');
    
    // Clear existing test user
    await User.deleteOne({ email: 'test@debug.com' });
    
    // Create one test user
    const testUser = new User({
      name: 'Debug Test User',
      email: 'test@debug.com',
      password: 'debug123',
      batch: '2024',
      role: 'Test User',
      skills: ['Testing'],
      bio: 'Debug test user'
    });
    
    const savedUser = await testUser.save();
    console.log('✅ Step 3 Complete: Created test user:', savedUser.name);
    
    console.log('\nStep 4: Verifying user creation...');
    const verifyUser = await User.findOne({ email: 'test@debug.com' });
    console.log('✅ Step 4 Complete: User verified:', !!verifyUser);
    
    console.log('\n🎉 All steps completed successfully!');
    console.log('Debug credentials: test@debug.com / debug123');
    
    // Wait before closing
    console.log('\nWaiting 3 seconds before closing...');
    await new Promise(resolve => setTimeout(resolve, 3000));
    
  } catch (error) {
    console.error('❌ Error occurred:', error.message);
    console.error('Error name:', error.name);
    console.error('Error code:', error.code);
    if (error.stack) {
      console.error('Stack trace:', error.stack.split('\n').slice(0, 5).join('\n'));
    }
  } finally {
    console.log('\n🔄 Closing connection...');
    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.close();
      console.log('✅ Connection closed');
    }
    console.log('🏁 Script finished');
    process.exit(0);
  }
}

// Handle process events
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error.message);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Start the debug process
debugSeed();

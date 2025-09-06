const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

async function seedWithWait() {
  try {
    console.log('🚀 Starting seed script with 1-hour wait...');
    console.log('Start time:', new Date().toLocaleString());
    
    // Connect to MongoDB
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000
    });
    
    console.log('✅ Connected to MongoDB');
    console.log('Database:', mongoose.connection.name);
    
    // Clear existing users
    await User.deleteMany({});
    console.log('Cleared existing users');
    
    // Create test users
    const users = [
      {
        name: 'Admin User',
        email: 'admin@alumniconnect.com',
        password: 'admin123',
        batch: '2018',
        role: 'System Administrator',
        skills: ['Management', 'Leadership'],
        company: 'Alumni Connect',
        location: 'Global',
        bio: 'System administrator'
      },
      {
        name: 'John Doe',
        email: 'john.doe@gmail.com',
        password: 'password123',
        batch: '2019',
        role: 'Software Engineer',
        skills: ['JavaScript', 'React'],
        company: 'Google',
        location: 'San Francisco',
        bio: 'Software engineer'
      },
      {
        name: 'Student User',
        email: 'student@college.edu',
        password: 'student123',
        batch: '2024',
        role: 'Computer Science Student',
        skills: ['Java', 'Python'],
        location: 'Mumbai',
        bio: 'CS student'
      }
    ];

    // Create users
    for (const userData of users) {
      const user = new User(userData);
      await user.save();
      console.log(`Created: ${user.name} (${user.email})`);
    }

    console.log('\n✅ Users created successfully!');
    console.log('\n🔐 Login Credentials:');
    console.log('Admin: admin@alumniconnect.com / admin123');
    console.log('User: john.doe@gmail.com / password123');
    console.log('Student: student@college.edu / student123');

    // Wait for 1 hour (3,600,000 milliseconds)
    const waitTime = 60 * 60 * 1000; // 1 hour in milliseconds
    const startWait = Date.now();
    
    console.log('\n⏰ Starting 1-hour wait...');
    console.log('Wait will end at:', new Date(Date.now() + waitTime).toLocaleString());
    
    // Show progress every 5 minutes
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startWait;
      const remaining = waitTime - elapsed;
      const minutesRemaining = Math.floor(remaining / (1000 * 60));
      
      if (remaining > 0) {
        console.log(`⏳ ${minutesRemaining} minutes remaining... (${new Date().toLocaleString()})`);
      } else {
        clearInterval(progressInterval);
      }
    }, 5 * 60 * 1000); // Every 5 minutes

    // Wait for the full hour
    await new Promise(resolve => setTimeout(resolve, waitTime));
    
    clearInterval(progressInterval);
    console.log('\n🎉 1-hour wait completed!');
    console.log('End time:', new Date().toLocaleString());
    
    // Verify users still exist
    const userCount = await User.countDocuments();
    console.log(`📊 Final user count: ${userCount}`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    console.log('\n🔄 Closing database connection...');
    await mongoose.connection.close();
    console.log('✅ Connection closed');
    console.log('🏁 Script finished');
    process.exit(0);
  }
}

// Handle interruption
process.on('SIGINT', async () => {
  console.log('\n\n⚠️  Script interrupted by user');
  console.log('Closing database connection...');
  await mongoose.connection.close();
  process.exit(0);
});

// Start the process
seedWithWait();

const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

// Disable mongoose buffering to prevent connection issues
mongoose.set('bufferCommands', false);

async function createTestUsers() {
  let connection;
  
  try {
    console.log('Connecting to MongoDB...');
    console.log('URI:', process.env.MONGODB_URI ? 'Set' : 'Not set');
    
    // Connect to MongoDB with persistent connection
    connection = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      family: 4
    });
    
    console.log('✅ Connected to MongoDB');
    console.log('Database:', connection.connection.name);
    console.log('Host:', connection.connection.host);

    // Wait a moment to ensure connection is stable
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Clear existing users
    console.log('Clearing existing users...');
    const deleteResult = await User.deleteMany({});
    console.log(`Deleted ${deleteResult.deletedCount} existing users`);

    // Create users array for batch creation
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
        bio: 'System administrator',
        preferences: {
          mentorshipAvailable: true,
          profileVisibility: 'public'
        }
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
        bio: 'Software engineer',
        preferences: {
          mentorshipAvailable: true,
          profileVisibility: 'public'
        }
      },
      {
        name: 'Student User',
        email: 'student@college.edu',
        password: 'student123',
        batch: '2024',
        role: 'Computer Science Student',
        skills: ['Java', 'Python'],
        location: 'Mumbai',
        bio: 'CS student',
        preferences: {
          mentorshipAvailable: false,
          profileVisibility: 'alumni-only'
        }
      }
    ];

    // Create users one by one with proper error handling
    console.log('Creating users...');
    for (let i = 0; i < users.length; i++) {
      try {
        const user = new User(users[i]);
        await user.save();
        console.log(`✅ Created: ${user.name} (${user.email})`);
        
        // Small delay between operations
        await new Promise(resolve => setTimeout(resolve, 500));
      } catch (userError) {
        console.error(`❌ Failed to create user ${users[i].name}:`, userError.message);
      }
    }

    // Verify users were created
    const userCount = await User.countDocuments();
    console.log(`\n📊 Total users in database: ${userCount}`);

    console.log('\n✅ Seeding completed successfully!');
    console.log('\n🔐 Login Credentials:');
    console.log('Admin: admin@alumniconnect.com / admin123');
    console.log('User: john.doe@gmail.com / password123');
    console.log('Student: student@college.edu / student123');

  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    if (error.stack) {
      console.error('Stack trace:', error.stack);
    }
  } finally {
    // Ensure connection is properly closed
    if (mongoose.connection.readyState === 1) {
      console.log('\nClosing database connection...');
      await mongoose.connection.close();
      console.log('Database connection closed');
    }
    process.exit(0);
  }
}

// Handle process termination
process.on('SIGINT', async () => {
  console.log('\nReceived SIGINT, closing connection...');
  await mongoose.connection.close();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\nReceived SIGTERM, closing connection...');
  await mongoose.connection.close();
  process.exit(0);
});

createTestUsers();

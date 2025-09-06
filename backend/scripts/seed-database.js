const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Event = require('../models/Event');
require('dotenv').config();

const seedUsers = [
  {
    name: 'Admin User',
    email: 'admin@alumniconnect.com',
    password: 'admin123',
    batch: '2018',
    role: 'System Administrator',
    skills: ['Management', 'Leadership', 'System Administration'],
    company: 'Alumni Connect',
    location: 'Global',
    bio: 'System administrator managing the Alumni Connect platform.',
    preferences: {
      mentorshipAvailable: true,
      profileVisibility: 'public'
    },
    mentorshipProfile: {
      expertise: ['Leadership', 'Management', 'Career Guidance'],
      experience: 'Over 5 years of experience in system administration and team leadership.',
      availability: 'high'
    }
  },
  {
    name: 'John Doe',
    email: 'john.doe@gmail.com',
    password: 'password123',
    batch: '2019',
    role: 'Senior Software Engineer',
    skills: ['JavaScript', 'React', 'Node.js', 'Python'],
    company: 'Google',
    location: 'San Francisco, CA',
    bio: 'Passionate software engineer with expertise in full-stack development.',
    linkedin: 'https://linkedin.com/in/johndoe',
    github: 'https://github.com/johndoe',
    preferences: {
      mentorshipAvailable: true,
      profileVisibility: 'public'
    },
    mentorshipProfile: {
      expertise: ['Full Stack Development', 'JavaScript', 'Career Transition'],
      experience: 'Senior engineer with 5+ years at top tech companies.',
      availability: 'medium'
    }
  },
  {
    name: 'Sarah Wilson',
    email: 'sarah.wilson@outlook.com',
    password: 'password123',
    batch: '2020',
    role: 'Product Manager',
    skills: ['Product Strategy', 'Agile', 'Analytics'],
    company: 'Microsoft',
    location: 'Seattle, WA',
    bio: 'Product manager focused on user experience and data-driven decisions.',
    linkedin: 'https://linkedin.com/in/sarahwilson',
    preferences: {
      mentorshipAvailable: true,
      profileVisibility: 'alumni-only'
    },
    mentorshipProfile: {
      expertise: ['Product Management', 'Strategy', 'User Research'],
      experience: 'Product manager with experience launching successful products.',
      availability: 'medium'
    }
  },
  {
    name: 'Mike Johnson',
    email: 'mike.johnson@yahoo.com',
    password: 'password123',
    batch: '2018',
    role: 'Data Scientist',
    skills: ['Python', 'Machine Learning', 'SQL', 'Statistics'],
    company: 'Netflix',
    location: 'Los Gatos, CA',
    bio: 'Data scientist specializing in machine learning and predictive analytics.',
    linkedin: 'https://linkedin.com/in/mikejohnson',
    github: 'https://github.com/mikejohnson',
    preferences: {
      mentorshipAvailable: true,
      profileVisibility: 'public'
    },
    mentorshipProfile: {
      expertise: ['Data Science', 'Machine Learning', 'Python'],
      experience: 'Senior data scientist with expertise in ML and analytics.',
      availability: 'low'
    }
  },
  {
    name: 'Emily Chen',
    email: 'emily.chen@gmail.com',
    password: 'password123',
    batch: '2021',
    role: 'UX Designer',
    skills: ['Figma', 'User Research', 'Prototyping'],
    company: 'Airbnb',
    location: 'San Francisco, CA',
    bio: 'UX designer passionate about creating intuitive user experiences.',
    linkedin: 'https://linkedin.com/in/emilychen',
    preferences: {
      mentorshipAvailable: true,
      profileVisibility: 'alumni-only'
    },
    mentorshipProfile: {
      expertise: ['UX Design', 'User Research', 'Design Systems'],
      experience: 'UX designer with experience in consumer products.',
      availability: 'high'
    }
  },
  {
    name: 'Alex Kumar',
    email: 'alex.kumar@gmail.com',
    password: 'password123',
    batch: '2017',
    role: 'DevOps Engineer',
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
    company: 'Amazon',
    location: 'Austin, TX',
    bio: 'DevOps engineer focused on scalable infrastructure and automation.',
    linkedin: 'https://linkedin.com/in/alexkumar',
    github: 'https://github.com/alexkumar',
    preferences: {
      mentorshipAvailable: true,
      profileVisibility: 'public'
    },
    mentorshipProfile: {
      expertise: ['DevOps', 'Cloud Infrastructure', 'Automation'],
      experience: 'Senior DevOps engineer with cloud and automation expertise.',
      availability: 'medium'
    }
  },
  {
    name: 'Priya Sharma',
    email: 'student1@college.edu',
    password: 'student123',
    batch: '2024',
    role: 'Computer Science Student',
    skills: ['Java', 'Python', 'Web Development'],
    location: 'Mumbai, India',
    bio: 'Final year CS student looking for mentorship and career guidance.',
    preferences: {
      mentorshipAvailable: false,
      profileVisibility: 'alumni-only'
    }
  },
  {
    name: 'Rahul Patel',
    email: 'student2@college.edu',
    password: 'student123',
    batch: '2026',
    role: 'Engineering Student',
    skills: ['C++', 'Data Structures', 'Algorithms'],
    location: 'Delhi, India',
    bio: 'Sophomore engineering student passionate about software development.',
    preferences: {
      mentorshipAvailable: false,
      profileVisibility: 'alumni-only'
    }
  }
];

const seedEvents = [
  {
    title: 'Alumni Tech Meetup 2025',
    description: 'Join us for an exciting tech meetup featuring industry leaders and networking opportunities.',
    date: new Date('2025-01-15T18:00:00Z'),
    time: '18:00',
    location: 'San Francisco, CA',
    category: 'networking',
    maxAttendees: 100,
    isVirtual: false,
    tags: ['technology', 'networking', 'career']
  },
  {
    title: 'Career Development Workshop',
    description: 'Learn essential skills for career advancement and professional growth.',
    date: new Date('2025-01-20T14:00:00Z'),
    time: '14:00',
    location: 'Virtual Event',
    category: 'career',
    maxAttendees: 50,
    isVirtual: true,
    virtualLink: 'https://zoom.us/j/123456789',
    tags: ['career', 'professional development', 'workshop']
  },
  {
    title: 'Annual Alumni Reunion',
    description: 'Celebrate our alumni community with food, fun, and reconnections.',
    date: new Date('2025-02-05T17:00:00Z'),
    time: '17:00',
    location: 'College Campus',
    category: 'social',
    maxAttendees: 200,
    isVirtual: false,
    tags: ['reunion', 'celebration', 'networking']
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Event.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const createdUsers = [];
    for (const userData of seedUsers) {
      const user = new User(userData);
      await user.save();
      createdUsers.push(user);
      console.log(`Created user: ${user.name} (${user.email})`);
    }

    // Create events with the first user as organizer
    const organizer = createdUsers[0];
    for (const eventData of seedEvents) {
      const event = new Event({
        ...eventData,
        organizer: organizer._id
      });
      await event.save();
      console.log(`Created event: ${event.title}`);
    }

    console.log('\n✅ Database seeded successfully!');
    console.log('\n🔐 Default Login Credentials:');
    console.log('Admin: admin@alumniconnect.com / admin123');
    console.log('User: john.doe@gmail.com / password123');
    console.log('Student: student1@college.edu / student123');
    
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\nDatabase connection closed');
  }
}

// Run the seed function
seedDatabase();

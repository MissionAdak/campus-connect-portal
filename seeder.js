import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Event from './models/Event.js';
import Committee from './models/Committee.js';
import Post from './models/Post.js';

// Load environment variables
dotenv.config();

// Sample data
const sampleEvents = [
  {
    title: 'Tech Workshop: Introduction to React',
    description: 'Learn the basics of React.js with hands-on coding exercises. Perfect for beginners!',
    date: new Date('2024-01-15T14:00:00Z'),
    committee: 'CSI-PCE',
    location: 'Computer Lab 101',
    time: '2:00 PM',
    category: 'technical'
  },
  {
    title: 'Cultural Festival',
    description: 'Annual cultural celebration featuring music, dance, and traditional performances.',
    date: new Date('2024-01-20T18:00:00Z'),
    committee: 'Cultural Club',
    location: 'Auditorium',
    time: '6:00 PM',
    category: 'cultural'
  },
  {
    title: 'Sports Meet',
    description: 'Inter-department sports competition with various athletic events.',
    date: new Date('2024-01-25T09:00:00Z'),
    committee: 'Sports Club',
    location: 'Sports Ground',
    time: '9:00 AM',
    category: 'sports'
  },
  {
    title: 'Academic Seminar: AI in Education',
    description: 'Exploring the impact of artificial intelligence on modern education systems.',
    date: new Date('2024-01-30T15:00:00Z'),
    committee: 'IEEE',
    location: 'Seminar Hall A',
    time: '3:00 PM',
    category: 'academic'
  }
];

const sampleCommittees = [
  {
    name: 'CSI-PCE',
    description: 'Computer Society of India - Programming and Coding Excellence chapter. We focus on developing programming skills and organizing tech events.',
    logo: '/logos/csi-pce.png',
    contact: {
      email: 'csi-pce@campus.edu',
      phone: '+91-98765-43210',
      website: 'https://csi-pce.campus.edu'
    },
    members: [
      { name: 'John Doe', role: 'President', email: 'john.doe@campus.edu' },
      { name: 'Jane Smith', role: 'Vice President', email: 'jane.smith@campus.edu' }
    ],
    category: 'technical'
  },
  {
    name: 'GDG Campus',
    description: 'Google Developer Group Campus chapter. We organize workshops, hackathons, and tech talks to promote Google technologies.',
    logo: '/logos/gdg-campus.png',
    contact: {
      email: 'gdg@campus.edu',
      phone: '+91-98765-43211',
      website: 'https://gdg.campus.edu'
    },
    members: [
      { name: 'Mike Johnson', role: 'Lead Organizer', email: 'mike.johnson@campus.edu' },
      { name: 'Sarah Wilson', role: 'Event Coordinator', email: 'sarah.wilson@campus.edu' }
    ],
    category: 'technical'
  },
  {
    name: 'IEEE Student Branch',
    description: 'Institute of Electrical and Electronics Engineers student branch. We focus on electrical engineering and technology innovation.',
    logo: '/logos/ieee-campus.png',
    contact: {
      email: 'ieee@campus.edu',
      phone: '+91-98765-43212',
      website: 'https://ieee.campus.edu'
    },
    members: [
      { name: 'Alex Brown', role: 'Chair', email: 'alex.brown@campus.edu' },
      { name: 'Emily Davis', role: 'Secretary', email: 'emily.davis@campus.edu' }
    ],
    category: 'technical'
  },
  {
    name: 'Cultural Club',
    description: 'Promoting arts, music, dance, and cultural activities on campus. We organize performances and cultural events throughout the year.',
    logo: '/logos/cultural-club.png',
    contact: {
      email: 'cultural@campus.edu',
      phone: '+91-98765-43213',
      website: 'https://cultural.campus.edu'
    },
    members: [
      { name: 'Priya Patel', role: 'Cultural Secretary', email: 'priya.patel@campus.edu' },
      { name: 'Raj Kumar', role: 'Event Manager', email: 'raj.kumar@campus.edu' }
    ],
    category: 'cultural'
  }
];

const samplePosts = [
  {
    title: 'Welcome to Campus Connect Portal!',
    content: 'Hello everyone! Welcome to our new Campus Connect Portal. This platform will help us stay connected and organized. Feel free to post questions, share updates, and engage with the community.',
    author: 'Admin Team',
    category: 'announcement',
    tags: ['welcome', 'introduction', 'platform'],
    isPinned: true
  },
  {
    title: 'Looking for team members for Hackathon',
    content: 'Hi! I\'m looking for 2-3 team members for the upcoming hackathon. Skills needed: React, Node.js, and MongoDB. Anyone interested?',
    author: 'TechEnthusiast',
    category: 'discussion',
    tags: ['hackathon', 'team', 'react', 'nodejs']
  },
  {
    title: 'Best study spots on campus?',
    content: 'I\'m new to campus and looking for quiet places to study. Any recommendations for the best study spots? Preferably with good lighting and power outlets.',
    author: 'NewStudent',
    category: 'question',
    tags: ['study', 'campus', 'recommendations']
  },
  {
    title: 'Upcoming Events This Month',
    content: 'Don\'t miss these exciting events: Tech Workshop (Jan 15), Cultural Festival (Jan 20), Sports Meet (Jan 25), and AI Seminar (Jan 30). Mark your calendars!',
    author: 'EventCoordinator',
    category: 'notice',
    tags: ['events', 'january', 'workshop', 'festival']
  }
];

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/campus-connect-portal');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  }
};

// Clear existing data
const clearData = async () => {
  try {
    await Event.deleteMany({});
    await Committee.deleteMany({});
    await Post.deleteMany({});
    console.log('✅ Existing data cleared');
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};

// Seed data
const seedData = async () => {
  try {
    // Insert events
    const events = await Event.insertMany(sampleEvents);
    console.log(`✅ ${events.length} events created`);

    // Insert committees
    const committees = await Committee.insertMany(sampleCommittees);
    console.log(`✅ ${committees.length} committees created`);

    // Insert posts
    const posts = await Post.insertMany(samplePosts);
    console.log(`✅ ${posts.length} posts created`);

    console.log('\n🎉 Database seeded successfully!');
    console.log(`📊 Total records: ${events.length + committees.length + posts.length}`);
  } catch (error) {
    console.error('Error seeding data:', error);
  }
};

// Main seeder function
const runSeeder = async () => {
  try {
    await connectDB();
    await clearData();
    await seedData();
    
    console.log('\n✨ Seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('Seeder failed:', error);
    process.exit(1);
  }
};

// Run seeder if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runSeeder();
}

export default runSeeder;

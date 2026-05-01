require('dotenv').config();
const connectDB = require('../config/db');
const Category = require('../models/Category');

const categories = [
  { name: 'Technology', slug: 'technology', description: 'Latest in tech, gadgets, and innovation', icon: '💻', color: '#6366f1' },
  { name: 'Web Development', slug: 'web-development', description: 'Frontend, backend, full-stack tutorials', icon: '🌐', color: '#0ea5e9' },
  { name: 'AI & Machine Learning', slug: 'ai-ml', description: 'Artificial intelligence, ML, and data science', icon: '🤖', color: '#8b5cf6' },
  { name: 'Design', slug: 'design', description: 'UI/UX, graphic design, and creative tools', icon: '🎨', color: '#ec4899' },
  { name: 'Career', slug: 'career', description: 'Job hunting, interviews, and career growth', icon: '🚀', color: '#f59e0b' },
  { name: 'Productivity', slug: 'productivity', description: 'Tools, tips, and habits for peak performance', icon: '⚡', color: '#10b981' },
  { name: 'Open Source', slug: 'open-source', description: 'Projects, contributions, and community', icon: '🔓', color: '#3b82f6' },
  { name: 'Tutorials', slug: 'tutorials', description: 'Step-by-step guides for developers', icon: '📚', color: '#ef4444' },
];

const seed = async () => {
  await connectDB();
  await Category.deleteMany({});
  await Category.insertMany(categories);
  console.log('✅ Categories seeded successfully!');
  process.exit(0);
};

seed();
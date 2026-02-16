const mongoose = require('mongoose');
const Product = require('../models/Product');
const Admin = require('../models/Admin');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/kora-noir');
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    const sampleProducts = [
      {
        name: 'KORA NOIR PREMIUM HOODIE',
        price: 4500,
        description: 'Experience luxury with our premium hoodie crafted from the finest materials. Designed for those who demand excellence and style in every aspect of life.',
        sizes: ['S', 'M', 'L', 'XL'],
        images: [],
        deliveryDays: 4,
        isActive: true,
        isDeleted: false
      },
      {
        name: 'KORA NOIR ELITE HOODIE',
        price: 5200,
        description: 'The ultimate statement piece for the modern elite. Exclusive limited edition design that embodies confidence and power.',
        sizes: ['S', 'M', 'L', 'XL'],
        images: [],
        deliveryDays: 4,
        isActive: true,
        isDeleted: false
      },
      {
        name: 'KORA NOIR SIGNATURE HOODIE',
        price: 3800,
        description: 'Classic elegance meets contemporary streetwear. The perfect blend of comfort and sophistication for the ambitious individual.',
        sizes: ['S', 'M', 'L', 'XL'],
        images: [],
        deliveryDays: 4,
        isActive: true,
        isDeleted: false
      }
    ];

    await Product.insertMany(sampleProducts);
    console.log('Sample products created');

    const existingAdmin = await Admin.findOne({ username: 'admin' });
    if (!existingAdmin) {
      const admin = new Admin({
        username: 'admin',
        password: 'admin123'
      });
      await admin.save();
      console.log('Default admin created: username: admin, password: admin123');
    } else {
      console.log('Default admin already exists');
    }

    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();

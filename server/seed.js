require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');

const sampleProducts = [
  {
    sku: 'vf-mouse-01',
    name: 'Pulse Wireless Gaming Mouse',
    category: 'Mice',
    price: 85.00,
    stockStatus: 'In stock',
    voltsReward: 170,
    badge: 'HOT DEAL',
    badgeType: 'amber',
    imageType: 'mouse'
  },
  {
    sku: 'vf-ctrl-02',
    name: 'Nova Wireless Controller',
    category: 'Controllers',
    price: 42.00,
    stockStatus: 'In stock',
    voltsReward: 85,
    badge: 'PLAYER PICK',
    badgeType: 'purple',
    imageType: 'controller'
  },
  {
    sku: 'vf-kb-03',
    name: 'Shift 75 Mechanical Keyboard',
    category: 'Keyboards',
    price: 60.00,
    stockStatus: 'In stock',
    voltsReward: 120,
    badge: 'FLASH BONUS',
    badgeType: 'cyan',
    imageType: 'keyboard'
  },
  {
    sku: 'vf-head-04',
    name: 'Echo Wireless Gaming Headset',
    category: 'Audio',
    price: 110.00,
    stockStatus: 'Low stock',
    voltsReward: 220,
    badge: 'VOLT BOOST',
    badgeType: 'violet',
    imageType: 'headset'
  },
  // --- New products added ---
  {
    sku: 'vf-mouse-05',
    name: 'Apex Ultralight Wired Mouse',
    category: 'Mice',
    price: 54.00,
    stockStatus: 'In stock',
    voltsReward: 110,
    badge: 'NEW DROP',
    badgeType: 'cyan',
    imageType: 'mouse'
  },
  {
    sku: 'vf-kb-06',
    name: 'Core 65 Compact Mechanical Keyboard',
    category: 'Keyboards',
    price: 78.00,
    stockStatus: 'In stock',
    voltsReward: 155,
    badge: 'FAN FAVORITE',
    badgeType: 'purple',
    imageType: 'keyboard'
  },
  {
    sku: 'vf-head-07',
    name: 'Aero Pro Wired Gaming Headset',
    category: 'Audio',
    price: 64.00,
    stockStatus: 'In stock',
    voltsReward: 130,
    badge: 'NEW DROP',
    badgeType: 'cyan',
    imageType: 'headset'
  }
];

async function runSeed() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/voltflow';
  await mongoose.connect(uri);
  await Product.deleteMany({});
  await Product.insertMany(sampleProducts);
  await User.deleteMany({});
  await User.create({
    username: 'student_demo',
    name: 'Demo Student',
    volts: 1250,
    totalOrders: 1,
    badges: ['First Spark', 'Power Buyer', 'Discount Hunter']
  });
  console.log('Database seeded successfully!');
  process.exit(0);
}

runSeed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
})
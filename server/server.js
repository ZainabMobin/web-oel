require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
const Order = require('./models/Order');

const app = express();
app.use(cors());
app.use(express.json());

const fallbackProducts = [
  { _id: '1', sku: 'vf-mouse-01', name: 'Pulse Wireless Gaming Mouse', category: 'Mice', price: 85.00, stockStatus: 'In stock', voltsReward: 170, badge: 'HOT DEAL', badgeType: 'amber', imageType: 'mouse' },
  { _id: '2', sku: 'vf-ctrl-02', name: 'Nova Wireless Controller', category: 'Controllers', price: 42.00, stockStatus: 'In stock', voltsReward: 85, badge: 'PLAYER PICK', badgeType: 'purple', imageType: 'controller' },
  { _id: '3', sku: 'vf-kb-03', name: 'Shift 75 Mechanical Keyboard', category: 'Keyboards', price: 60.00, stockStatus: 'In stock', voltsReward: 120, badge: 'FLASH BONUS', badgeType: 'cyan', imageType: 'keyboard' },
  { _id: '4', sku: 'vf-head-04', name: 'Echo Wireless Gaming Headset', category: 'Audio', price: 110.00, stockStatus: 'Low stock', voltsReward: 220, badge: 'VOLT BOOST', badgeType: 'violet', imageType: 'headset' },
  { _id: '5', sku: 'vf-head-07', name: 'Aero Pro Wired Gaming Headset', category: 'Audio', price: 64.00, stockStatus: 'In stock', voltsReward: 130, badge: 'NEW DROP', badgeType: 'cyan', imageType: 'headsetPro' }
];

let fallbackUser = {
  username: 'student_demo',
  name: 'Demo Student',
  volts: 1250,
  totalOrders: 1,
  badges: ['First Spark', 'Power Buyer', 'Discount Hunter']
};

let useMongo = false;

const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/voltflow';
mongoose.connect(uri, { serverSelectionTimeoutMS: 2500 })
  .then(async () => {
    useMongo = true;
    console.log('Connected to MongoDB');
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(fallbackProducts.map(({ _id, ...rest }) => rest));
    }
    const existingUser = await User.findOne({ username: 'student_demo' });
    if (!existingUser) {
      await User.create(fallbackUser);
    }
  })
  .catch(() => {
    useMongo = false;
    console.log('MongoDB not reachable — running with in-memory demo store.');
  });

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', database: useMongo ? 'mongodb' : 'in-memory' });
});

app.get('/api/products', async (req, res) => {
  try {
    const { category, search } = req.query;
    let list = useMongo ? await Product.find().lean() : [...fallbackProducts];
    if (category && category !== 'All') {
      list = list.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/user', async (req, res) => {
  try {
    if (useMongo) {
      const user = await User.findOne({ username: 'student_demo' }).lean();
      return res.json(user || fallbackUser);
    }
    res.json(fallbackUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const { items = [], useVolts = false, mode = 'zen' } = req.body;
    if (!items.length) return res.status(400).json({ error: 'Cart is empty' });

    const subtotal = items.reduce((sum, i) => sum + Number(i.price) * Number(i.qty), 0);
    const totalQty = items.reduce((sum, i) => sum + Number(i.qty), 0);

    const user = useMongo ? await User.findOne({ username: 'student_demo' }) : fallbackUser;
    const canRedeem = useVolts && user.volts >= 1000;
    const usedVolts = canRedeem ? 1000 : 0;
    const discount = canRedeem ? +(subtotal * 0.10).toFixed(2) : 0;
    const total = +(subtotal - discount).toFixed(2);

    const baseVolts = items.reduce((sum, i) => sum + Number(i.voltsReward || 0) * Number(i.qty), 0);
    const comboBonus = totalQty >= 2 ? 200 : 0;
    const earnedVolts = baseVolts + comboBonus;

    const newVolts = user.volts - usedVolts + earnedVolts;
    const newBadges = new Set(user.badges || []);
    newBadges.add('First Spark');
    if (totalQty >= 2) newBadges.add('Power Buyer');
    if (canRedeem) newBadges.add('Discount Hunter');

    if (useMongo) {
      const order = await Order.create({ items, subtotal, discount, total, usedVolts, earnedVolts, mode });
      user.volts = newVolts;
      user.totalOrders += 1;
      user.badges = Array.from(newBadges);
      await user.save();
      return res.status(201).json({ order, user });
    } else {
      fallbackUser = {
        ...fallbackUser,
        volts: newVolts,
        totalOrders: fallbackUser.totalOrders + 1,
        badges: Array.from(newBadges)
      };
      return res.status(201).json({
        order: { items, subtotal, discount, total, usedVolts, earnedVolts, mode, createdAt: new Date().toISOString() },
        user: fallbackUser
      });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`VoltFlow API running on http://localhost:${PORT}`));

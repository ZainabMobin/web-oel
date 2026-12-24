const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  items: [{
    productId: String,
    name: String,
    price: Number,
    qty: Number,
    voltsReward: Number
  }],
  subtotal: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  total: { type: Number, required: true },
  usedVolts: { type: Number, default: 0 },
  earnedVolts: { type: Number, default: 0 },
  mode: { type: String, enum: ['zen', 'arcade'], default: 'zen' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);

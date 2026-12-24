const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  sku: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, enum: ['Mice', 'Controllers', 'Keyboards', 'Audio'], required: true },
  price: { type: Number, required: true },
  stockStatus: { type: String, enum: ['In stock', 'Low stock'], default: 'In stock' },
  voltsReward: { type: Number, required: true },
  badge: { type: String, required: true },
  badgeType: { type: String, enum: ['amber', 'purple', 'cyan', 'violet'], default: 'cyan' },
  imageType: { type: String, enum: ['mouse', 'controller', 'keyboard', 'headset'], required: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);

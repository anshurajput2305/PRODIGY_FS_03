const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  brand:    { type: String, required: true },
  category: { type: String, required: true },
  price:    { type: Number, required: true },
  oldPrice: { type: Number },
  image:    { type: String, required: true },
  badge:    { type: String, enum: ['sale', 'new', 'hot', ''], default: '' },
  rating:   { type: Number, default: 4.5 },
  reviews:  { type: Number, default: 0 },
  stock:    { type: Number, default: 50 },
  description: { type: String },
  colors:   [String],
  storage:  [String],
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);

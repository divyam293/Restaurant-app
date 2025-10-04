const mongoose = require('mongoose');

const dishSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  image: String,
  category: String,
  isAvailable: { type: Boolean, default: true }
});

module.exports = mongoose.model('Dish', dishSchema);
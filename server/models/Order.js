const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userName: String,
  userPhone: String,
  address: String,
  items: [
    {
      _id: String,
      name: String,
      price: Number,
      quantity: Number
    }
  ],
  totalAmount: Number,
  status: { type: String, default: 'Pending' }, // Pending, Preparing, Out for Delivery, Delivered
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
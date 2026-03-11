const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name:     String,
    image:    String,
    price:    Number,
    qty:      Number,
  }],
  totalAmount: { type: Number, required: true },
  delivery:    { type: Number, default: 49 },
  address: {
    fullName: String,
    phone:    String,
    street:   String,
    city:     String,
    pincode:  String,
  },
  status: {
    type: String,
    enum: ['Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'],
    default: 'Confirmed'
  },
  orderId: { type: String, unique: true },
}, { timestamps: true });

// Auto-generate orderId
orderSchema.pre('save', function (next) {
  if (!this.orderId) {
    this.orderId = 'TZ-' + Date.now().toString().slice(-8);
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);

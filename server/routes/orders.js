const router = require('express').Router();
const Order = require('../models/Order');
const { protect } = require('../middleware/auth');

// POST /api/orders  — place an order
router.post('/', protect, async (req, res) => {
  try {
    const { items, totalAmount, delivery, address } = req.body;
    const order = await Order.create({ user: req.user._id, items, totalAmount, delivery, address });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/orders/my  — logged-in user's orders
router.get('/my', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/orders/track/:orderId
router.get('/track/:orderId', async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ orderId: order.orderId, status: order.status, createdAt: order.createdAt });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

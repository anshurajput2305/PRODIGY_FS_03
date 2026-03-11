const router = require('express').Router();
const Product = require('../models/Product');

// GET /api/products  (with optional ?category=&search=&sort=)
router.get('/', async (req, res) => {
  try {
    const { category, search, sort } = req.query;
    let query = {};
    if (category && category !== 'all') query.category = category;
    if (search) query.name = { $regex: search, $options: 'i' };
    let products = Product.find(query);
    if (sort === 'price-asc')  products = products.sort({ price:  1 });
    if (sort === 'price-desc') products = products.sort({ price: -1 });
    if (sort === 'rating')     products = products.sort({ rating: -1 });
    res.json(await products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Product not found' });
    res.json(p);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

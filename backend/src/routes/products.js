const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const { search, category, page = 1, limit = 20 } = req.query;
  // TODO: query DB with filters
  res.json({ products: [], page, limit, total: 0 });
});

router.get('/:id', (req, res) => {
  res.json({ product: null });
});

router.post('/', (req, res) => {
  const { title, description, price, currency, category, imageUrl, stock } = req.body;
  // TODO: validate, save to DB
  res.status(201).json({ message: 'Product created' });
});

router.put('/:id', (req, res) => {
  res.json({ message: 'Product updated' });
});

router.delete('/:id', (req, res) => {
  res.json({ message: 'Product deleted' });
});

module.exports = router;
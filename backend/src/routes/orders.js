const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.json({ orders: [] }));

router.get('/:id', (req, res) => res.json({ order: null }));

router.post('/', (req, res) => {
  const { productId, quantity, buyerWallet } = req.body;
  res.status(201).json({ message: 'Order placed', orderId: null });
});

router.patch('/:id/confirm', (req, res) => res.json({ message: 'Order confirmed, funds released' }));

router.patch('/:id/dispute', (req, res) => res.json({ message: 'Dispute raised' }));

module.exports = router;
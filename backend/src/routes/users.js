const express = require('express');
const router = express.Router();

router.post('/register', (req, res) => {
  const { walletAddress, username } = req.body;
  res.status(201).json({ message: 'User registered' });
});

router.get('/:walletAddress', (req, res) => res.json({ user: null }));

router.get('/:walletAddress/storefront', (req, res) => res.json({ listings: [] }));

module.exports = router;
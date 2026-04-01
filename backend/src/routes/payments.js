const express = require("express");
const router = express.Router();
const { buildPaymentTransaction, buildEscrowTransaction, submitTransaction } = require("../stellar/transactions");

router.post("/build", async (req, res) => {
  try {
    const { senderWallet, receiverWallet, amount, asset } = req.body;
    const xdr = await buildPaymentTransaction({ senderWallet, receiverWallet, amount, asset });
    res.json({ xdr });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post("/escrow", async (req, res) => {
  try {
    const { buyerWallet, sellerWallet, amount, asset, orderId } = req.body;
    const xdr = await buildEscrowTransaction({ buyerWallet, sellerWallet, amount, asset, orderId });
    res.json({ xdr });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post("/submit", async (req, res) => {
  try {
    const { signedXdr } = req.body;
    const result = await submitTransaction(signedXdr);
    res.json({ result });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
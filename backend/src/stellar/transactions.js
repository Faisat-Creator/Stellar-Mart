const StellarSdk = require("@stellar/stellar-sdk");

const server = new StellarSdk.Horizon.Server(
  process.env.STELLAR_HORIZON_URL || "https://horizon-testnet.stellar.org"
);
const networkPassphrase = process.env.STELLAR_NETWORK === "mainnet"
  ? StellarSdk.Networks.PUBLIC : StellarSdk.Networks.TESTNET;

async function buildPaymentTransaction({ senderWallet, receiverWallet, amount, asset }) {
  const account = await server.loadAccount(senderWallet);
  const stellarAsset = asset === "XLM" ? StellarSdk.Asset.native()
    : new StellarSdk.Asset(asset.code, asset.issuer);
  const tx = new StellarSdk.TransactionBuilder(account, {
    fee: await server.fetchBaseFee(), networkPassphrase,
  }).addOperation(StellarSdk.Operation.payment({
    destination: receiverWallet, asset: stellarAsset, amount: String(amount),
  })).setTimeout(180).build();
  return tx.toXDR();
}

async function buildEscrowTransaction({ buyerWallet, sellerWallet, amount, asset, orderId }) {
  const escrowKeypair = StellarSdk.Keypair.fromSecret(process.env.ESCROW_SECRET_KEY);
  const account = await server.loadAccount(buyerWallet);
  const stellarAsset = asset === "XLM" ? StellarSdk.Asset.native()
    : new StellarSdk.Asset(asset.code, asset.issuer);
  const tx = new StellarSdk.TransactionBuilder(account, {
    fee: await server.fetchBaseFee(), networkPassphrase,
  }).addOperation(StellarSdk.Operation.payment({
    destination: escrowKeypair.publicKey(), asset: stellarAsset, amount: String(amount),
  })).addMemo(StellarSdk.Memo.text("order:" + orderId)).setTimeout(180).build();
  return tx.toXDR();
}

async function submitTransaction(signedXdr) {
  const tx = StellarSdk.TransactionBuilder.fromXDR(signedXdr, networkPassphrase);
  return await server.submitTransaction(tx);
}

module.exports = { buildPaymentTransaction, buildEscrowTransaction, submitTransaction };
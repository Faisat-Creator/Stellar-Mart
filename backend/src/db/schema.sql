CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wallet_address VARCHAR(56) UNIQUE NOT NULL,
  username VARCHAR(100),
  trust_score NUMERIC(3,2) DEFAULT 5.00,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_wallet VARCHAR(56) REFERENCES users(wallet_address),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  price NUMERIC(20,7) NOT NULL,
  currency VARCHAR(20) NOT NULL DEFAULT "XLM",
  category VARCHAR(100),
  image_url TEXT,
  stock INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id),
  buyer_wallet VARCHAR(56) REFERENCES users(wallet_address),
  seller_wallet VARCHAR(56) REFERENCES users(wallet_address),
  quantity INTEGER NOT NULL DEFAULT 1,
  total_amount NUMERIC(20,7) NOT NULL,
  currency VARCHAR(20) NOT NULL,
  status VARCHAR(50) DEFAULT "pending",
  stellar_tx_hash VARCHAR(64),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
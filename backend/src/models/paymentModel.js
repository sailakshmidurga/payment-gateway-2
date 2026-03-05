import pool from "../config/db.js";

export const createPaymentsTable = async () => {

  const query = `
    CREATE TABLE IF NOT EXISTS payments (
      id VARCHAR(64) PRIMARY KEY,
      order_id VARCHAR(64),
      amount INTEGER NOT NULL,
      currency VARCHAR(10) DEFAULT 'INR',
      method VARCHAR(20),
      status VARCHAR(20) DEFAULT 'pending',
      captured BOOLEAN DEFAULT false,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await pool.query(query);

  console.log("✅ Payments table ready");
};
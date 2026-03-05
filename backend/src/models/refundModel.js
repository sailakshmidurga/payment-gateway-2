import pool from "../config/db.js";

export const createRefundTable = async () => {

  const query = `
    CREATE TABLE IF NOT EXISTS refunds (
      id VARCHAR(64) PRIMARY KEY,
      payment_id VARCHAR(64),
      amount INTEGER,
      status VARCHAR(20) DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await pool.query(query);

  console.log("✅ Refund table ready");
};
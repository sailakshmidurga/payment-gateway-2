import pool from "../config/db.js";

export const createIdempotencyTable = async () => {

  const query = `
    CREATE TABLE IF NOT EXISTS idempotency_keys (
      id SERIAL PRIMARY KEY,
      idempotency_key VARCHAR(255) UNIQUE,
      payment_id VARCHAR(64),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await pool.query(query);

  console.log(" Idempotency table ready");
};
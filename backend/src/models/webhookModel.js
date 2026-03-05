import pool from "../config/db.js";

export const createWebhookTable = async () => {

  const query = `
    CREATE TABLE IF NOT EXISTS webhook_logs (
      id SERIAL PRIMARY KEY,
      payment_id VARCHAR(64),
      webhook_url TEXT,
      status VARCHAR(20),
      response_code INTEGER,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await pool.query(query);

  console.log("✅ Webhook logs table ready");
};
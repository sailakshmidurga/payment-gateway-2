import pool from "../config/db.js";
import paymentQueue from "../queues/paymentQueue.js";
import { randomUUID } from "crypto";

export const createPayment = async (req, res) => {

  try {

    const idemKey = req.headers["idempotency-key"];

    if (!idemKey) {
      return res.status(400).json({
        error: "Idempotency-Key header required"
      });
    }

    // ✅ STEP 1 — check existing request
    const existing = await pool.query(
      `SELECT response
       FROM idempotency_keys
       WHERE idempotency_key=$1`,
      [idemKey]
    );

    // ✅ already processed
    if (existing.rows.length > 0) {
      console.log("♻️ Returning stored response");

      return res.status(200).json(
        existing.rows[0].response
      );
    }

    // ✅ STEP 2 — create new payment
    const { order_id, amount, method } = req.body;

    const paymentId = "pay_" + randomUUID();

    await pool.query(
      `INSERT INTO payments
       (id, order_id, amount, method, status)
       VALUES ($1,$2,$3,$4,$5)`,
      [paymentId, order_id, amount, method, "pending"]
    );

    // ⭐ STEP 3 — CREATE RESPONSE SNAPSHOT
    const responseData = {
      id: paymentId,
      order_id,
      amount,
      method,
      status: "pending"
    };

    // ⭐ STEP 4 — SAVE IDEMPOTENCY SNAPSHOT
    await pool.query(
      `INSERT INTO idempotency_keys
       (idempotency_key, payment_id, response)
       VALUES ($1,$2,$3)`,
      [idemKey, paymentId, responseData]
    );

    // ✅ STEP 5 — async processing
    await paymentQueue.add("processPayment", {
      paymentId
    });

    // ✅ STEP 6 — return SAME snapshot always
    res.status(201).json(responseData);

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Payment creation failed"
    });
  }
};
import pool from "../config/db.js";
import refundQueue from "../queues/refundQueue.js";
import { randomUUID } from "crypto";

export const createRefund = async (req, res) => {

  try {

    const { payment_id, amount } = req.body;

    const refundId = "refund_" + randomUUID();

    await pool.query(
      `INSERT INTO refunds
       (id, payment_id, amount, status)
       VALUES ($1,$2,$3,$4)`,
      [refundId, payment_id, amount, "pending"]
    );

    await refundQueue.add("processRefund", {
      refundId,
      payment_id
    });

    res.status(201).json({
      refund_id: refundId,
      status: "pending"
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Refund failed"
    });
  }
};
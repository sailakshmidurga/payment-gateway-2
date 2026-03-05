import { Worker } from "bullmq";
import redisConnection from "../config/redis.js";
import pool from "../config/db.js";
import crypto from "crypto";
import fetch from "node-fetch";

const WEBHOOK_SECRET = "gateway_secret";

const worker = new Worker(
  "webhookQueue",

  async (job) => {

    const { paymentId, status } = job.data;

    const webhookUrl =
      "http://localhost:9000/webhook"; // merchant endpoint

    const payload = JSON.stringify({
      payment_id: paymentId,
      status,
    });

    const signature = crypto
      .createHmac("sha256", WEBHOOK_SECRET)
      .update(payload)
      .digest("hex");

    try {

      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-signature": signature,
        },
        body: payload,
      });

      await pool.query(
        `INSERT INTO webhook_logs
         (payment_id, webhook_url, status, response_code)
         VALUES ($1,$2,$3,$4)`,
        [
          paymentId,
          webhookUrl,
          "delivered",
          response.status,
        ]
      );

      console.log(" Webhook delivered");

    } catch (err) {

      await pool.query(
        `INSERT INTO webhook_logs
         (payment_id, webhook_url, status)
         VALUES ($1,$2,$3)`,
        [paymentId, webhookUrl, "failed"]
      );

      console.log(" Webhook failed");
    }
  },

  { connection: redisConnection }
);

worker.on("completed", () =>
  console.log("Webhook job done")
);
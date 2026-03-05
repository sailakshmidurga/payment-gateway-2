import { Worker } from "bullmq";
import redisConnection from "../config/redis.js";
import pool from "../config/db.js";
import webhookQueue from "../queues/webhookQueue.js";

const worker = new Worker(
  "paymentQueue",

  async (job) => {
    const { paymentId } = job.data;

    console.log(" Processing payment:", paymentId);

    await new Promise((resolve) =>
      setTimeout(resolve, 3000)
    );

    const success = Math.random() > 0.2;
    const status = success ? "success" : "failed";

    await pool.query(
      `UPDATE payments
       SET status=$1,
           updated_at=NOW()
       WHERE id=$2`,
      [status, paymentId]
    );

    console.log(` Payment ${paymentId} → ${status}`);

    //  enqueue webhook delivery
    await webhookQueue.add("deliverWebhook", {
      paymentId,
      status,
    });

    console.log(" Webhook job added");

    return status;
  },

  {
    connection: redisConnection,
  }
);

worker.on("completed", (job) => {
  console.log(" Job completed:", job.id);
});

worker.on("failed", (job, err) => {
  console.error(" Job failed:", err);
});
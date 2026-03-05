import { Worker } from "bullmq";
import redisConnection from "../config/redis.js";
import pool from "../config/db.js";

const worker = new Worker(
  "refundQueue",

  async (job) => {

    const { refundId } = job.data;

    console.log("💰 Processing refund:", refundId);

    await new Promise(resolve =>
      setTimeout(resolve, 3000)
    );

    await pool.query(
      `UPDATE refunds
       SET status='success',
           updated_at=NOW()
       WHERE id=$1`,
      [refundId]
    );

    console.log("✅ Refund completed:", refundId);
  },

  { connection: redisConnection }
);

worker.on("completed", () =>
  console.log("Refund job done")
);
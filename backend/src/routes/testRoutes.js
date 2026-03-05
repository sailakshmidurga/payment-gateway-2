import express from "express";
import paymentQueue from "../queues/paymentQueue.js";

const router = express.Router();

router.get("/test-job", async (req, res) => {

  await paymentQueue.add("processPayment", {
    paymentId: "TEST123",
  });

  res.send("Job Added ✅");
});

export default router;
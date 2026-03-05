import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import "./config/db.js";

import testRoutes from "./routes/testRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import refundRoutes from "./routes/refundRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";

import { createPaymentsTable } from "./models/paymentModel.js";
import { createWebhookTable } from "./models/webhookModel.js";
import { createIdempotencyTable } from "./models/idempotencyModel.js";
import { createRefundTable } from "./models/refundModel.js";

dotenv.config();

const app = express();

/* ==============================
   MIDDLEWARE
================================*/
app.use(cors());
app.use(express.json());

/* ==============================
   ROUTES
================================*/
app.use("/api", testRoutes);
app.use("/api", paymentRoutes);
app.use("/api", refundRoutes);
app.use("/api", jobRoutes);

app.get("/", (req, res) => {
  res.send("Payment Gateway API Running ✅");
});

const PORT = process.env.PORT || 8000;

/* ==============================
   DATABASE WAIT LOGIC
   (CRITICAL FOR DOCKER)
================================*/
async function waitForDatabase(retries = 10) {
  while (retries) {
    try {
      console.log("⏳ Checking PostgreSQL connection...");

      await createPaymentsTable();
      await createWebhookTable();
      await createIdempotencyTable();
      await createRefundTable();

      console.log("✅ Database Ready");
      return;

    } catch (err) {
      console.log("❌ Database not ready. Retrying in 5 seconds...");
      retries--;

      await new Promise(resolve =>
        setTimeout(resolve, 5000)
      );
    }
  }

  throw new Error("❌ Database connection failed after retries");
}

/* ==============================
   SERVER START
================================*/
async function startServer() {
  try {

    await waitForDatabase();

    app.listen(PORT, () => {
      console.log(`🚀 API running on port ${PORT}`);
    });

  } catch (err) {
    console.error("Startup Error:", err);
    process.exit(1);
  }
}

startServer();
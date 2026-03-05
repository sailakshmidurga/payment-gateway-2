import express from "express";
import { createRefund } from "../controllers/refundController.js";

const router = express.Router();

router.post("/v1/refunds", createRefund);

export default router;
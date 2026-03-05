import express from "express";
import { getJobStatus }
  from "../controllers/jobController.js";

const router = express.Router();

router.get("/v1/jobs/status", getJobStatus);

export default router;
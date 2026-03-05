import { Queue } from "bullmq";
import redisConnection from "../config/redis.js";

const refundQueue = new Queue("refundQueue", {
  connection: redisConnection,
});

export default refundQueue;
import { Queue } from "bullmq";
import redisConnection from "../config/redis.js";

const webhookQueue = new Queue("webhookQueue", {
  connection: redisConnection,
});

export default webhookQueue;
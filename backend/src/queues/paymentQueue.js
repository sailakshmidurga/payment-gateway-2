import { Queue } from "bullmq";
import redisConnection from "../config/redis.js";

const paymentQueue = new Queue("paymentQueue", {
  connection: redisConnection,
});

export default paymentQueue;
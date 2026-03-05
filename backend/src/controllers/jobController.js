import paymentQueue from "../queues/paymentQueue.js";
import webhookQueue from "../queues/webhookQueue.js";
import refundQueue from "../queues/refundQueue.js";

export const getJobStatus = async (req, res) => {

  try {

    const paymentCounts =
      await paymentQueue.getJobCounts();

    const webhookCounts =
      await webhookQueue.getJobCounts();

    const refundCounts =
      await refundQueue.getJobCounts();

    res.json({
      paymentQueue: paymentCounts,
      webhookQueue: webhookCounts,
      refundQueue: refundCounts
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: "Failed to fetch queue status"
    });
  }
};
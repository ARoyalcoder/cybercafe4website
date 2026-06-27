import cron from "node-cron";
import { Subscription } from "../models/subscription.model.js";
import { logger } from "../utils/logger.js";

// Run every day at midnight (IST time)
// 0 0 * * *
cron.schedule(
  "0 0 * * *",
  async () => {
    try {
      logger.info(
        "Starting subscription reset cron job..."
      );

      const now = new Date();
      const expiredCount =
        await Subscription.updateMany(
          {
            expiresAt: { $lt: now },
            status: "active",
          },
          {
            status: "expired",
          }
        );

      logger.info(
        `Expired subscriptions updated count: ${expiredCount.modifiedCount}`
      );
    } catch (error) {
      logger.error(
        "Subscription Reset cron job failed",
        error as Error
      );
    }
  },
  {
    scheduled: true,
    timezone: "Asia/Kolkata",
  }
);
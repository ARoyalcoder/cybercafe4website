import dotenv from "dotenv";
dotenv.config();
import { connectRedis } from "./config/redis.js";

import dns from "dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import app from "./app.js";
import connectDB from "./config/db.js";
import "./jobs/subscriptionReset.js";
import { logger } from "./utils/logger.js";

const PORT = Number(process.env.PORT) || 5000;

let server: any;

/* ---------------- Start Server ---------------- */

const startServer = async () => {
  try {
    await connectDB();
    await connectRedis();

    server = app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
    });
  } catch (error) {
    logger.error("Database/Redis Connection Failed", error as Error);
    process.exit(1);
  }
};

startServer();

/* ---------------- Unhandled Promise Rejection ---------------- */

process.on("unhandledRejection", (reason) => {
  logger.error("UNHANDLED REJECTION", reason as Error);

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
});

/* ---------------- Uncaught Exception ---------------- */

process.on("uncaughtException", (error) => {
  logger.error("UNCAUGHT EXCEPTION", error);
  process.exit(1);
});

/* ---------------- SIGTERM ---------------- */

process.on("SIGTERM", () => {
  logger.warn("SIGTERM Received");

  if (server) {
    server.close(() => {
      logger.info("Server Closed");
      process.exit(0);
    });
  }
});

/* ---------------- SIGINT (Ctrl + C) ---------------- */

process.on("SIGINT", () => {
  logger.warn("Server Stopped via SIGINT");

  if (server) {
    server.close(() => {
      process.exit(0);
    });
  }
});
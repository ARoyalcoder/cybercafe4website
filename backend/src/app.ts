import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
// @ts-ignore
import morgan from "morgan";
import mongoose from "mongoose";
import { isRedisConnected } from "./config/redis.js";

/* Config */
import passport from "./config/passport.js";

/* Middleware */
import { limiter } from "./middleware/rateLimit.middleware.js";
import { globalErrorHandler } from "./middleware/error.middleware.js";

/* Routes */
import authRoutes from "./routes/auth.routes.js";
import publicRoutes from "./routes/public.routes.js";
import folderRoutes from "./routes/folder.routes.js";
import subscriptionRoutes from "./routes/subscription.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import fileRoutes from "./routes/file.routes.js"
const app = express();

/* -------------------------------------------------------------------------- */
/*                               Security Layer                               */
/* -------------------------------------------------------------------------- */

app.use(morgan("combined"));
app.use(helmet());
// app.use(limiter);
app.use(compression());

const allowedOrigins = [
  process.env.CLIENT_URL,
  process.env.CLIENT_URL2,
].filter(Boolean) as string[];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(new Error(`Origin ${origin} not allowed by CORS`));
      }
    },
    credentials: true,
  })
);

/* -------------------------------------------------------------------------- */
/*                              Request Parsers                               */
/* -------------------------------------------------------------------------- */

app.use(express.json({ limit: "10mb" }));

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(cookieParser());

/* -------------------------------------------------------------------------- */
/*                             Authentication                                 */
/* -------------------------------------------------------------------------- */

app.use(passport.initialize());

/* -------------------------------------------------------------------------- */
/*                               Health Check                                 */
/* -------------------------------------------------------------------------- */

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "API Working",
  });
});

app.get("/api/health", (_req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  res.status(dbConnected ? 200 : 500).json({
    success: dbConnected,
    uptime: process.uptime(),
    timestamp: Date.now(),
    database: dbConnected ? "healthy" : "unhealthy",
    redis: isRedisConnected ? "healthy" : "unhealthy",
  });
});

/* -------------------------------------------------------------------------- */
/*                                   Routes                                   */
/* -------------------------------------------------------------------------- */

app.use("/api/auth", authRoutes);
app.use("/api/public", publicRoutes);
app.use("/api/folders", folderRoutes);
app.use("/api/subscription", subscriptionRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/files", fileRoutes);
/* -------------------------------------------------------------------------- */
/*                              Not Found Route                               */
/* -------------------------------------------------------------------------- */

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

/* -------------------------------------------------------------------------- */
/*                               Error Handler                                */
/* -------------------------------------------------------------------------- */

app.use(globalErrorHandler);

export default app;
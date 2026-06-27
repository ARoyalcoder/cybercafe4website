import mongoose from "mongoose";
import { logger } from "../utils/logger.js";

const connectDB = async (): Promise<void> => {
  try {
    const connectionInstance = await mongoose.connect(
      process.env.MONGODB_URI as string,
      {
        maxPoolSize: 100, // Handle high concurrent queries
        minPoolSize: 10,  // Pre-warmed sockets ready
        socketTimeoutMS: 45000,
        serverSelectionTimeoutMS: 5000,
      } as mongoose.ConnectOptions
    );

    logger.info(
      `MongoDB Connected: ${connectionInstance.connection.host}`
    );
  } catch (error) {
    logger.error("MongoDB Connection Error", error as Error);
    process.exit(1);
  }
};

export default connectDB;
import mongoose from "mongoose";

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

    console.log(
      `MongoDB Connected: ${connectionInstance.connection.host}`
    );
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
    process.exit(1);
  }
};

export default connectDB;
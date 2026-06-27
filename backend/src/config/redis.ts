import { createClient } from "redis";
import dotenv from "dotenv";    
dotenv.config();

export const redisClient = createClient({
    url: process.env.REDIS_URL,
});

export let isRedisConnected = false;

redisClient.on("connect", () => {
    console.log("✅ Redis Connected");
    isRedisConnected = true;
});

redisClient.on("error", (err) => {
    console.error("❌ Redis Connection Error:", err);
    isRedisConnected = false;
});

export const connectRedis = async () => {
    try {
        await redisClient.connect();
    } catch (error) {
        console.error(
            "⚠️ Redis initial connection failed. Fallback to direct DB mode.",
            error
        );
        isRedisConnected = false;
    }
};
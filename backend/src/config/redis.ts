import { createClient } from "redis";
import dotenv from "dotenv";    
import { logger } from "../utils/logger.js";
dotenv.config();

export const redisClient = createClient({
    url: process.env.REDIS_URL,
});

export let isRedisConnected = false;

redisClient.on("connect", () => {
    logger.info("Redis Connected");
    isRedisConnected = true;
});

redisClient.on("error", (err) => {
    logger.error("Redis Connection Error", err);
    isRedisConnected = false;
});

export const connectRedis = async () => {
    try {
        await redisClient.connect();
    } catch (error) {
        logger.error(
            "Redis initial connection failed. Fallback to direct DB mode.",
            error as Error
        );
        isRedisConnected = false;
    }
};
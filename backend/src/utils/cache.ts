import { redisClient, isRedisConnected } from "../config/redis.js";
import { logger } from "./logger.js";

/**
 * Retrieves cached data from Redis.
 * Falls back to null if Redis is disconnected.
 */
export const cacheGet = async (key: string): Promise<any | null> => {
  if (!isRedisConnected) return null;
  try {
    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    logger.error(`[Cache] Redis Get Error for key ${key}`, error as Error);
    return null;
  }
};

/**
 * Saves data into Redis cache with a Time-To-Live (TTL).
 * Falls back silently if Redis is disconnected.
 */
export const cacheSet = async (key: string, value: any, ttlSeconds: number = 300): Promise<void> => {
  if (!isRedisConnected) return;
  try {
    await redisClient.set(key, JSON.stringify(value), {
      EX: ttlSeconds,
    });
  } catch (error) {
    logger.error(`[Cache] Redis Set Error for key ${key}`, error as Error);
  }
};

/**
 * Invalidates (deletes) all cache keys matching a user's folder list.
 */
export const cacheInvalidateUser = async (userId: string): Promise<void> => {
  if (!isRedisConnected) return;
  try {
    const keys = await redisClient.keys(`folders:user:${userId}:*`);
    if (keys.length) {
      await redisClient.del(keys);
      logger.info(`[Cache] Invalidated ${keys.length} list keys for user ${userId}`);
    }
  } catch (error) {
    logger.error(`[Cache] Redis Invalidate User Error for ${userId}`, error as Error);
  }
};

/**
 * Invalidates specific folder detail cache and the user's folder list cache.
 */
export const cacheInvalidateFolder = async (folderId: string, userId: string): Promise<void> => {
  if (!isRedisConnected) return;
  try {
    const key = `folder:details:${folderId}:user:${userId}`;
    await redisClient.del(key);
    logger.info(`[Cache] Invalidated detail key: ${key}`);
    await cacheInvalidateUser(userId);
  } catch (error) {
    logger.error(`[Cache] Redis Invalidate Folder Error for ${folderId}`, error as Error);
  }
};

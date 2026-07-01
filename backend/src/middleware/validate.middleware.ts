import mongoose from "mongoose";
import { Request, Response, NextFunction } from "express";

/**
 * Middleware to check if a specific parameter is a valid MongoDB ObjectId.
 * Prevents NoSQL Injection and database query crashes.
 */
export const validateObjectId = (paramName: string = "id") => {
  return (req: Request, res: Response, next: NextFunction) => {
    const id = req.params[paramName];
    if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: `Invalid ID format for parameter: ${paramName}`,
      });
    }
    next();
  };
};



import { Subscription } from "../models/subscription.model.js";

import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { PLAN_LIMITS } from "../utils/planLimits.js";

import { Request, Response, NextFunction } from "express";

export const checkSubscription = asyncHandler(
  async (
    req: any,
    _res: Response,
    next: NextFunction
  ) => {
    // Check authentication
    

    const subscription =
      await Subscription.findOne({
        user: req.user._id,
      });

    if (!subscription) {
      throw new ApiError(
        404,
        "Subscription not found"
      );
    }

    // Check expiry
    if (
      subscription.expiresAt &&
      new Date(subscription.expiresAt) <
        new Date()
    ) {
      const updatedSub = await Subscription.findByIdAndUpdate(
        subscription._id,
        {
          plan: "free",
          status: "active",
          expiresAt: null,
          uploadCount: 0,
        },
        { new: true }
      );

      if (updatedSub) {
        subscription.plan = "free";
        subscription.status = "active";
        subscription.expiresAt = null;
        subscription.uploadCount = 0;
      }
    }

    const plan =
      String(
        subscription.plan
      ).toLowerCase();

    const limits =
      PLAN_LIMITS[
        plan as keyof typeof PLAN_LIMITS
      ];

    if (!limits) {
      throw new ApiError(
        400,
        `Invalid subscription plan: ${subscription.plan}`
      );
    }

    const uploadCount =
      subscription.uploadCount || 0;

    if (
      uploadCount >= limits.uploads
    ) {
      throw new ApiError(
        403,
        "Monthly upload limit reached. Please upgrade your plan."
      );
    }

    req.subscription =
      subscription;

    next();
  }
);
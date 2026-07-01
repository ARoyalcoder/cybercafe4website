import { Request, Response } from "express";
import { Folder } from "../models/folder.model.js";
import { File } from "../models/file.model.js";
import { Subscription } from "../models/subscription.model.js";
import { supabase } from "../config/supabase.js";
import { cacheGet, cacheSet, cacheInvalidateFolder, cacheInvalidateUser } from "../utils/cache.js";
import { logger } from "../utils/logger.js";



export const getMyFolders = async (
  req: any,
  res: Response
) => {
  try {
    const page =
      Number(req.query.page) || 1;

    const limit =
      Number(req.query.limit) || 10;

    const search =
      req.query.search || "";

    const status =
      req.query.status || "";

    const cacheKey = `folders:user:${req.user._id}:page:${page}:limit:${limit}:search:${search}:status:${status}`;
    const cachedData = await cacheGet(cacheKey);
    if (cachedData) {
      return res.status(200).json({
        success: true,
        folders: cachedData.folders,
        pagination: cachedData.pagination,
        fromCache: true,
      });
    }

    const query: any = {
      owner: req.user._id,
    };

    if (search) {
      query.$or = [
        {
          customerName: {
            $regex: search,
            $options: "i",
          },
        },
        {
          folderName: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    if (status) {
      query.status = status;
    }

    const totalFolders =
      await Folder.countDocuments(
        query
      );

    const folders =
      await Folder.find(query)
        .sort({
          createdAt: -1,
        })
        .skip(
          (page - 1) * limit
        )
        .limit(limit);

    const result = {
      folders,
      pagination: {
        currentPage: page,
        totalPages:
          Math.ceil(
            totalFolders /
            limit
          ),
        totalFolders,
        limit,
      },
    };

    await cacheSet(cacheKey, result, 120); // cache lists for 2 mins

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    logger.error("Failed to fetch folders", error as Error);

    return res.status(500).json({
      success: false,
      message:
        "Failed to fetch folders",
    });
  }
};


export const updateFolderStatus =
  async (
    req: any,
    res: any
  ) => {
    try {
      const { status } =
        req.body;

      const allowedStatuses =
        [
          "pending",
          "completed",
          "processing",
          "rejected",
        ];

      if (
        !allowedStatuses.includes(
          status
        )
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid status",
        });
      }

      const folder =
        await Folder.findOneAndUpdate(
          {
            _id:
              req.params.id,

            owner:
              req.user._id,
          },
          { status },
          { returnDocument: "after" }
        );

      if (!folder) {
        return res.status(404).json({
          success: false,
          message:
            "Folder not found",
        });
      }

      // Invalidate Redis Cache
      await cacheInvalidateFolder(folder._id.toString(), req.user._id.toString());

      return res.status(200).json({
        success: true,
        message:
          "Folder status updated successfully",
        folder,
      });
    } catch (error) {
      logger.error("Failed to update folder status", error as Error);

      return res.status(500).json({
        success: false,
        message:
          "Internal Server Error",
      });
    }
  };


export const deleteFolder = async (
  req: any,
  res: any
) => {
  try {
    const folder = await Folder.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!folder) {
      return res.status(404).json({
        success: false,
        message: "Folder not found",
      });
    }

    const files = await File.find({
      folder: folder._id,
    });

    // Delete from Supabase Storage
    if (files.length > 0) {
      const paths = files.map(
        (file) => file.storagePath
      );

      const { error } =
        await supabase.storage
          .from("documents")
          .remove(paths);

      if (error) {
        logger.error("Supabase Delete Error", error);

        return res.status(500).json({
          success: false,
          message:
            "Failed to delete files from storage",
        });
      }
    }

    // Safely update subscription usage
    const totalSizeDeduct = files.reduce((sum, f) => sum + (f.fileSize || 0), 0);
    const totalFilesCount = files.length;
    if (totalFilesCount > 0) {
      const sub = await Subscription.findOne({ user: req.user._id });
      if (sub) {
        const newStorageUsed = Math.max(0, sub.storageUsed - totalSizeDeduct);
        const newUploadCount = Math.max(0, sub.uploadCount - totalFilesCount);
        await Subscription.findByIdAndUpdate(sub._id, {
          storageUsed: newStorageUsed,
          uploadCount: newUploadCount
        });
      }
    }

    // Delete File Documents
    await File.deleteMany({
      folder: folder._id,
    });

    // Delete Folder
    await Folder.findByIdAndDelete(
      folder._id
    );

    // Invalidate Cache
    await cacheInvalidateFolder(folder._id.toString(), req.user._id.toString());

    return res.status(200).json({
      success: true,
      message:
        "Folder deleted successfully",
    });
  } catch (error) {
    logger.error("Failed to delete folder", error as Error);

    return res.status(500).json({
      success: false,
      message:
        "Internal Server Error",
    });
  }
};


export const deleteMultipleFolders =
  async (
    req: any,
    res: any
  ) => {
    try {
      const { folderIds } =
        req.body;

      if (
        !folderIds ||
        !folderIds.length
      ) {
        return res.status(400).json({
          success: false,
          message:
            "No folders selected",
        });
      }

      const files =
        await File.find({
          folder: {
            $in: folderIds,
          },
        });

      // Delete files from Supabase Storage
      if (files.length > 0) {
        const storagePaths =
          files.map(
            (file) =>
              file.storagePath
          );

        const { error } =
          await supabase.storage
            .from("documents")
            .remove(
              storagePaths

            );

        if (error) {
          logger.error("Supabase Bulk Delete Error", error);

          return res.status(500).json({
            success: false,
            message:
              "Failed to delete storage files",
          });
        }
      }

      // Safely update subscription usage
      const totalSizeDeduct = files.reduce((sum, f) => sum + (f.fileSize || 0), 0);
      const totalFilesCount = files.length;
      if (totalFilesCount > 0) {
        const sub = await Subscription.findOne({ user: req.user._id });
        if (sub) {
          const newStorageUsed = Math.max(0, sub.storageUsed - totalSizeDeduct);
          const newUploadCount = Math.max(0, sub.uploadCount - totalFilesCount);
          await Subscription.findByIdAndUpdate(sub._id, {
            storageUsed: newStorageUsed,
            uploadCount: newUploadCount
          });
        }
      }

      // Delete file documents
      await File.deleteMany({
        folder: {
          $in: folderIds,
        },
      });

      // Delete folders
      await Folder.deleteMany({
        _id: {
          $in: folderIds,
        },
        owner:
          req.user._id,
      });

      // Invalidate Cache
      await cacheInvalidateUser(req.user._id.toString());
      for (const id of folderIds) {
        await cacheInvalidateFolder(id, req.user._id.toString());
      }

      return res.status(200).json({
        success: true,
        message:
          "Folders deleted successfully",
      });
    } catch (error) {
      logger.error("Failed to bulk delete folders", error as Error);

      return res.status(500).json({
        success: false,
        message:
          "Internal Server Error",
      });
    }
  };

 

export const getFolderDetails =
  async (
    req: any,
    res: Response
  ) => {
    try {
      const cacheKey = `folder:details:${req.params.id}:user:${req.user._id}`;
      const cachedData = await cacheGet(cacheKey);
      if (cachedData) {
        return res.status(200).json({
          success: true,
          folder: cachedData.folder,
          files: cachedData.files,
          fromCache: true,
        });
      }

      const folder =
        await Folder.findOne({
          _id: req.params.id,
          owner: req.user._id,
        });

      if (!folder) {
        return res.status(404).json({
          success: false,
          message:
            "Folder not found",
        });
      }

      const files =
        await File.find({
          folder: folder._id,
        })
          .select(
            "fileName fileType fileSize fileUrl storagePath createdAt"
          )
          .sort({
            createdAt: -1,
          });

      const result = {
        folder,
        files,
      };

      await cacheSet(cacheKey, result, 300); // cache details for 5 mins

      return res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      logger.error("Folder Details Error", error as Error);

      return res.status(500).json({
        success: false,
        message:
          "Failed to fetch folder details",
      });
    }
  };
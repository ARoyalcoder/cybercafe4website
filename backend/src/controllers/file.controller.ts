import { PDFDocument } from "pdf-lib";
import axios from "axios";
import { File } from "../models/file.model.js";
import { Folder } from "../models/folder.model.js";
import { Subscription } from "../models/subscription.model.js";
import { supabase } from "../config/supabase.js";
import { PLAN_LIMITS } from "../utils/planLimits.js";
import crypto from "crypto";
import { cacheInvalidateUser } from "../utils/cache.js";
import { logger } from "../utils/logger.js";

export const getUserPdfs = async (req: any, res: any) => {
  try {
    const pdfs = await File.find({
      owner: req.user._id,
      fileType: "application/pdf"
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      files: pdfs
    });
  } catch (error) {
    logger.error("Failed to fetch user PDFs", error as Error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch PDF files"
    });
  }
};

export const saveMergedPdf = async (req: any, res: any) => {
  try {
    const { fileName, folderId, replaceFileId, saveAsNewFolder, newFolderName } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        success: false,
        message: "No merged PDF file uploaded"
      });
    }

    const userId = req.user._id;

    // Check subscription limits
    const subscription = await Subscription.findOne({ user: userId });
    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found"
      });
    }

    // Check expiry
    if (
      subscription.expiresAt &&
      new Date(subscription.expiresAt) < new Date()
    ) {
      await Subscription.findByIdAndUpdate(
        subscription._id,
        {
          plan: "free",
          status: "active",
          expiresAt: null,
          uploadCount: 0,
        }
      );
      subscription.plan = "free";
      subscription.status = "active";
      subscription.expiresAt = null as any;
      subscription.uploadCount = 0;
    }

    const plan = subscription.plan.toLowerCase();
    const limits = PLAN_LIMITS[plan as keyof typeof PLAN_LIMITS];
    if (!limits) {
      return res.status(500).json({
        success: false,
        message: "Invalid plan limits"
      });
    }

    const storageLimitBytes = limits.storage * 1024 * 1024;
    
    // Check if limits exceeded
    if (subscription.storageUsed + file.size > storageLimitBytes) {
      return res.status(403).json({
        success: false,
        message: "Storage limit exceeded. Please upgrade."
      });
    }

    if (subscription.uploadCount + 1 > limits.uploads) {
      return res.status(403).json({
        success: false,
        message: "Upload count limit exceeded. Please upgrade."
      });
    }

    // Determine folder
    let targetFolderId = folderId;
    
    if (saveAsNewFolder === "true" || saveAsNewFolder === true) {
      const nameOfFolder = newFolderName || "Merged PDFs";
      const newFolder = await Folder.create({
        owner: userId,
        customerName: req.user.name || "Self",
        folderName: nameOfFolder,
        status: "completed",
        totalFiles: 0
      });
      targetFolderId = newFolder._id;
    } else if (!targetFolderId) {
      // Find or create default "Merged PDFs" folder
      let defaultFolder = await Folder.findOne({
        owner: userId,
        folderName: "Merged PDFs"
      });
      if (!defaultFolder) {
        defaultFolder = await Folder.create({
          owner: userId,
          customerName: req.user.name || "Self",
          folderName: "Merged PDFs",
          status: "completed",
          totalFiles: 0
        });
      }
      targetFolderId = defaultFolder._id;
    }

    // If replacing an existing file, delete the old file first
    if (replaceFileId) {
      const oldFile = await File.findOne({ _id: replaceFileId, owner: userId });
      if (oldFile) {
        // Delete from Supabase Storage
        if (oldFile.storagePath) {
          await supabase.storage.from("documents").remove([oldFile.storagePath]);
        }
        // Deduct old file size from subscription
        const fileSizeToDeduct = oldFile.fileSize || 0;
        await Subscription.findOneAndUpdate(
          { user: userId },
          { 
            $inc: { 
              storageUsed: -fileSizeToDeduct,
              uploadCount: -1
            } 
          }
        );
        // Decrease old folder file count
        if (oldFile.folder) {
          await Folder.findByIdAndUpdate(oldFile.folder, { $inc: { totalFiles: -1 } });
        }
        // Delete old file document
        await File.findByIdAndDelete(oldFile._id);
      }
    }

    // Upload new merged PDF to Supabase Storage
    const fileExt = "pdf";
    const randomName = `${crypto.randomUUID()}.${fileExt}`;
    const storagePath = `${userId}/${randomName}`;

    const { error: uploadError } = await supabase.storage
      .from("documents")
      .upload(storagePath, file.buffer, {
        contentType: "application/pdf",
        upsert: false
      });

    if (uploadError) {
      logger.error("Supabase merge upload failed", uploadError);
      return res.status(500).json({
        success: false,
        message: "Failed to upload merged PDF to storage"
      });
    }

    const { data: publicUrlData } = supabase.storage
      .from("documents")
      .getPublicUrl(storagePath);

    const fileUrl = publicUrlData.publicUrl;

    // Create the File document
    const newFile = await File.create({
      owner: userId,
      folder: targetFolderId,
      uploadedBy: {
        name: req.user.name || "Self"
      },
      fileName: fileName || `merged_${Date.now()}.pdf`,
      fileType: "application/pdf",
      fileSize: file.size,
      fileUrl,
      storagePath,
      thumbnailUrl: "/pdf-icon.png"
    });

    // Update folder file count
    await Folder.findByIdAndUpdate(targetFolderId, {
      $inc: { totalFiles: 1 },
      $set: { status: "completed" }
    });

    // Increment user subscription usage
    await Subscription.findOneAndUpdate(
      { user: userId },
      {
        $inc: {
          storageUsed: file.size,
          uploadCount: 1
        }
      }
    );

    // Invalidate dashboard caching
    await cacheInvalidateUser(userId.toString());

    return res.status(200).json({
      success: true,
      message: "Merged PDF saved successfully",
      file: newFile
    });

  } catch (error) {
    logger.error("Failed to save merged PDF", error as Error);
    return res.status(500).json({
      success: false,
      message: "Failed to save merged PDF file"
    });
  }
};


export const downloadFile =
    async (
        req: any,
        res: any,
    ) => {
        try {
            const file =
                await File.findById(
                    req.params.id
                );

            if (!file) {
                return res
                    .status(404)
                    .json({
                        success: false,
                    });
            }
            if (!file.fileUrl) {
                return res.status(400).json({
                    success: false,
                    message:
                        "File URL not found",
                });
            }
            const response =
                await fetch(
                    file.fileUrl
                );

            const buffer =
                Buffer.from(
                    await response.arrayBuffer()
                );

            res.setHeader(
                "Content-Disposition",
                `attachment; filename="${file.fileName}"`
            );

            res.setHeader(
                "Content-Type",
                file.fileType
            );

            return res.send(
                buffer
            );
        } catch (error) {
            return res
                .status(500)
                .json({
                    success: false,
                });
        }
    };



export const compressPdf =
    async (
        req: any,
        res: any
    ) => {
        try {
            const file =
                await File.findById(
                    req.params.id
                );

            if (!file) {
                return res.status(404).json({
                    success: false,
                });
            }

            if (!file.fileUrl) {
                return res.status(400).json({
                    success: false,
                    message:
                        "File URL not found",
                });
            }
            const pdfBytes =
                await axios
                    .get(
                        file.fileUrl,
                        {
                            responseType:
                                "arraybuffer",
                        }
                    )
                    .then(
                        (r) => r.data
                    );

            const pdfDoc =
                await PDFDocument.load(
                    pdfBytes
                );

            const compressed =
                await pdfDoc.save({
                    useObjectStreams: true,
                });

            res.setHeader(
                "Content-Disposition",
                `attachment; filename=compressed_${file.fileName}`
            );

            res.setHeader(
                "Content-Type",
                "application/pdf"
            );

            return res.send(
                Buffer.from(
                    compressed
                )
            );
        } catch (error) {
            logger.error("PDF compression failed", error as Error);

            return res.status(500).json({
                success: false,
            });
        }
    };
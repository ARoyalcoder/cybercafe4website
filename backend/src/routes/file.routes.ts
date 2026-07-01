import { compressPdf, downloadFile, getUserPdfs, saveMergedPdf } from "../controllers/file.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";
import { validateObjectId } from "../middleware/validate.middleware.js";
import { upload } from "../middleware/upload.middleware.js";
import { Router } from "express";
const router = Router();

router.get(
    "/pdfs",
    verifyJWT,
    getUserPdfs
);

router.post(
    "/save-merged",
    verifyJWT,
    upload.single("file"),
    saveMergedPdf
);

router.get(
    "/download/:id",
    verifyJWT,
    validateObjectId("id"),
    downloadFile
);

router.post(
    "/compress/:id",
    verifyJWT,
    validateObjectId("id"),
    compressPdf
);

export default router; 
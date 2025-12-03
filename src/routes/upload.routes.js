import express from "express";

import { upload, memoryUpload } from "../middlewares/multer.middleware.js";

import {
  uploadSingleFile,
  uploadToCloud,
  uploadMultipleFiles,
} from "../controllers/upload.controller.js";

const router = express.Router();

// ------------------------------
// Upload file on disk
// ------------------------------

router.post("/disk", upload.single("file"), uploadSingleFile);

// multiple files
// router.post("/disk/multiple", upload.array("files", 5), uploadMultipleFiles);

router.post(
  "/disk/multiple",
  upload.fields([
    { name: "avatar", maxCount: 1 },
    { name: "gallery", maxCount: 5 },
  ]),
  uploadMultipleFiles
);

// ------------------------------
// Upload file into memory buffer (for cloud)
// ------------------------------

router.post("/memory", memoryUpload.single("file"), uploadToCloud);

// multiple files
router.post(
  "/memory/multiple",
  memoryUpload.array("files", 5),
  uploadMultipleFiles
);

export default router;

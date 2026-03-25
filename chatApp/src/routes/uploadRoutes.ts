import express from "express"
import upload from "../upload/fileUpload.js";

const router = express.Router();

router.post("/upload", upload.single("cv"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    return res.status(200).json({
      success: true,
      file: req.file.filename,
      path: req.file.path,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Upload failed",
    });
  }
});

export default router


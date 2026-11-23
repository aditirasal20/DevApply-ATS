
import express from "express";
import { requireAuthMiddleware } from "../middlewares/auth.middleware.js";
import { upload } from "../configs/multer.js";
import { analyzeATSResume } from "../controllers/ats.controller.js";

const router = express.Router();

router.post(
  "/analyze",
  requireAuthMiddleware,
  upload.single("resume"),
  analyzeATSResume
);

router.get("/ping", (req, res) => {
  res.json({
    success: true,
    message: "ATS routes working",
  });
});

export default router;

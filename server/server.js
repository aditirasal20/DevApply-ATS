import "dotenv/config";
import atsRoutes from "./routes/ats.routes.js";

import express from "express";
import cors from "cors";

import { connectDB } from "./db/index.js";
import { requireAuthMiddleware } from "./middlewares/auth.middleware.js";

import resumeRoutes from "./routes/resume.routes.js";
import activityRoutes from "./routes/activity.routes.js";
import userRoutes from "./routes/user.routes.js";
import subscriptionRoutes from "./routes/subscription.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
import coverLetterRoutes from "./routes/coverLetter.routes.js";
import projectBulletsRoutes from "./routes/projectBullets.routes.js";
import jobFitRoutes from "./routes/jobFit.routes.js";
import debugRoutes from "./routes/debug.routes.js";

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:3000",
  "https://dev-apply-ats.vercel.app",
  "https://dev-apply-p7sffexn5-aditirasal20s-projects.vercel.app",
  ...(process.env.FRONTEND_URL || "")
    .split(",")
    .map((url) => url.trim())
    .filter(Boolean),
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.use("/api/resume", resumeRoutes);
app.use("/api/ats", atsRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/user", userRoutes);
app.use("/api/subscription", subscriptionRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/cover-letter", coverLetterRoutes);
app.use("/api/project-bullets", projectBulletsRoutes);
app.use("/api/job-fit", jobFitRoutes);
app.use("/api/debug", debugRoutes);

app.get("/", (req, res) => {
  res.send("DevApply backend running 🚀");
});

app.get("/api/protected", requireAuthMiddleware, (req, res) => {
  const { userId } = req.auth();

  res.json({
    success: true,
    message: "Authentication successful",
    userId,
  });
});

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Server startup failed:", error);
    process.exit(1);
  });

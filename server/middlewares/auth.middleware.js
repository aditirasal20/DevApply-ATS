
import { requireAuth } from "@clerk/express";

const publishableKey = process.env.CLERK_PUBLISHABLE_KEY;

if (!publishableKey) {
  throw new Error("CLERK_PUBLISHABLE_KEY is missing from server/.env");
}

const authorizedParties = [
  "https://dev-apply-ashen.vercel.app",
  "https://dev-apply-ats.vercel.app",
  "https://dev-apply-p7sffexn5-aditirasal20s-projects.vercel.app",
  "http://localhost:5174",
  "http://localhost:5173",
  "http://localhost:3000",
  ...(process.env.FRONTEND_URL || "")
    .split(",")
    .map((url) => url.trim())
    .filter(Boolean),
];

export const requireAuthMiddleware = requireAuth({
  publishableKey,
  authorizedParties,
});


import { requireAuth } from "@clerk/express";

const publishableKey = process.env.CLERK_PUBLISHABLE_KEY;

if (!publishableKey) {
  throw new Error("CLERK_PUBLISHABLE_KEY is missing from server/.env");
}

export const requireAuthMiddleware = requireAuth({
  publishableKey,
  authorizedParties: [
    "http://localhost:5174",
    "http://localhost:5173",
  ],
});

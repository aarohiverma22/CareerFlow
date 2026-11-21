import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js";
import authRoutes from "./modules/auth/auth.routes.js";
import applicationRoutes from "./modules/applications/application.routes.js";
import interviewRoutes from "./modules/interview/interview.routes.js";
import dashboardRoutes from "./modules/dashboard/dashboard.routes.js";
import profileRoutes from "./modules/profile/profile.routes.js";
import settingsRoutes from "./modules/settings/settings.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";
import notFound from "./middleware/notFound.js";
import { apiLimiter, authLimiter } from "./middleware/rateLimit.middleware.js";

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: env.frontendUrl,
  }),
);

app.use(express.json({ limit: "10kb" }));

// Rate limiting
app.use("/api/auth", authLimiter);
app.use("/api", apiLimiter);

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/interviews", interviewRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/settings", settingsRoutes);

// Health check should be before the API 404 handler
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "CareerFlow API is running",
  });
});

// Unknown API endpoint
app.use("/api", notFound);

// Unknown client route
app.use(notFound);

// Error middleware
app.use(errorMiddleware);

export default app;

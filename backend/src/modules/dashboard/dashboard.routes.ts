import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware.js";
import {
  getDashboardAnalytics,
  getDashboardPipeline,
  getUpcomingInterviews,
  getRecentApplications,
} from "./dashboard.controller.js";

const router = Router();
router.use(authenticate);
router.get("/analytics", getDashboardAnalytics);
router.get("/pipeline", getDashboardPipeline);
router.get("/upcoming-interviews", getUpcomingInterviews);
router.get("/recent-applications", getRecentApplications);

export default router;

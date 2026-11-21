import { Router } from "express";
import {
  signup,
  login,
  logout,
  refresh,
  forgotPassword,
  resetPassword,
  changePassword,
} from "./auth.controller.js";
import {
  authenticate,
  authenticateRefresh,
} from "../../middleware/auth.middleware.js";

const router = Router();

router.post("/signup", signup);
router.post("/login", login);

router.post("/logout", authenticateRefresh, logout);
router.post("/refresh", authenticateRefresh, refresh);
router.post("/change-password", authenticate, changePassword);

router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

export default router;

import type { Request, Response, NextFunction } from "express";
import { verifyToken, hashToken, findUserById } from "../modules/auth/auth.service.js";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
      refreshToken?: string;
    }
  }
}

export interface AuthRequest extends Request {
  userId?: string;
}

const sendUnauthorized = (res: Response, message: string): void => {
  res.status(401).json({
    success: false,
    message,
  });
};

// Protects routes with an access token: { sub, tokenVersion }
export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    sendUnauthorized(res, "Authentication token is required.");
    return;
  }

  const token = authorization.slice("Bearer ".length).trim();

  if (!token) {
    sendUnauthorized(res, "Invalid authentication token.");
    return;
  }

  try {
    const payload = verifyToken(token);

    if (
      payload.purpose === "refresh" ||
      payload.purpose === "reset" ||
      typeof payload.tokenVersion !== "number"
    ) {
      sendUnauthorized(res, "Invalid authentication token.");
      return;
    }

    const user = await findUserById(payload.sub);

    if (!user || !user.isActive || user.tokenVersion !== payload.tokenVersion) {
      sendUnauthorized(res, "Invalid or expired authentication token.");
      return;
    }

    req.userId = payload.sub;
    next();
  } catch {
    sendUnauthorized(res, "Invalid or expired authentication token.");
  }
};

// Protects token refresh endpoints with a refresh token: { sub, tokenVersion, purpose: "refresh" }
export const authenticateRefresh = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    sendUnauthorized(res, "Refresh token is required.");
    return;
  }

  const token = authorization.slice("Bearer ".length).trim();

  if (!token) {
    sendUnauthorized(res, "Invalid refresh token.");
    return;
  }

  try {
    const payload = verifyToken(token);

    if (payload.purpose !== "refresh" || typeof payload.tokenVersion !== "number") {
      sendUnauthorized(res, "Invalid refresh token.");
      return;
    }

    const user = await findUserById(payload.sub);

    if (
      !user ||
      !user.isActive ||
      user.tokenVersion !== payload.tokenVersion ||
      user.refreshTokenHash !== hashToken(token)
    ) {
      sendUnauthorized(res, "Invalid refresh token.");
      return;
    }

    req.userId = payload.sub;
    req.refreshToken = token;
    next();
  } catch {
    sendUnauthorized(res, "Invalid or expired refresh token.");
  }
};

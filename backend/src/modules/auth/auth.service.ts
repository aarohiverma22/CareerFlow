import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import type { SignOptions } from "jsonwebtoken";
import mongoose from "mongoose";
import { env } from "../../config/env.js";
import User from "./user.model.js";

export interface TokenPayload {
  sub: string;
  tokenVersion?: number;
  purpose?: string;
}

export const hashToken = (token: string): string =>
  crypto.createHash("sha256").update(token).digest("hex");

export const createAccessToken = (userId: string, tokenVersion: number): string =>
  jwt.sign({ sub: userId, tokenVersion }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as SignOptions["expiresIn"],
  });

export const createRefreshToken = (userId: string, tokenVersion: number): string =>
  jwt.sign({ sub: userId, tokenVersion, purpose: "refresh" }, env.jwtSecret, {
    expiresIn: env.jwtRefreshExpiresIn as SignOptions["expiresIn"],
  });

export const createResetToken = (userId: string): string =>
  jwt.sign({ sub: userId, purpose: "reset" }, env.jwtSecret, {
    expiresIn: env.jwtResetExpiresIn as SignOptions["expiresIn"],
  });

export const verifyToken = (token: string): TokenPayload => {
  const decoded = jwt.verify(token, env.jwtSecret);

  if (
    typeof decoded === "string" ||
    typeof decoded.sub !== "string" ||
    !decoded.sub ||
    !mongoose.isValidObjectId(decoded.sub)
  ) {
    throw new Error("Invalid token payload.");
  }

  return decoded as TokenPayload;
};

export const findUserById = (userId: string) =>
  User.findById(userId).select(
    "+passwordHash +tokenVersion +refreshTokenHash +resetPasswordTokenHash +resetPasswordExpires",
  );

export const findUserByEmail = (email: string) =>
  User.findOne({ email }).select(
    "+passwordHash +tokenVersion +refreshTokenHash +resetPasswordTokenHash +resetPasswordExpires",
  );

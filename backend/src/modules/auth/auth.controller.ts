import bcrypt from "bcryptjs";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiError from "../../utils/ApiError.js";
import User from "./user.model.js";
import {
  createAccessToken,
  createRefreshToken,
  createResetToken,
  findUserById,
  hashToken,
  verifyToken,
  type TokenPayload,
} from "./auth.service.js";
import {
  signupSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
} from "./auth.validation.js";

const toFieldErrors = (
  issues: { path: (string | number | symbol)[]; message: string }[],
) =>
  issues.map((issue) => ({
    field: issue.path.join("."),
    message: issue.message,
  }));

const buildAuthData = (
  user: { id: string; name: string; email: string },
  token: string,
  refreshToken: string,
) => ({
  user: { id: user.id, name: user.name, email: user.email },
  token,
  refreshToken,
});

export const signup = asyncHandler(async (req, res) => {
  const parsed = signupSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new ApiError(400, "Validation failed.", true, toFieldErrors(parsed.error.issues));
  }

  const { name, email, password } = parsed.data;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new ApiError(409, "An account with this email already exists.");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, passwordHash });

  const tokenVersion = user.tokenVersion;
  const accessToken = createAccessToken(user.id, tokenVersion);
  const refreshToken = createRefreshToken(user.id, tokenVersion);
  user.refreshTokenHash = hashToken(refreshToken);
  await user.save({ validateBeforeSave: false });

  res.status(201).json({
    success: true,
    message: "Account created successfully.",
    data: buildAuthData(user, accessToken, refreshToken),
  });
});

export const login = asyncHandler(async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new ApiError(400, "Validation failed.", true, toFieldErrors(parsed.error.issues));
  }

  const { email, password } = parsed.data;

  const user = await User.findOne({ email }).select(
    "+passwordHash +tokenVersion +refreshTokenHash",
  );

  if (!user || !user.isActive) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);

  if (!passwordMatches) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const tokenVersion = user.tokenVersion;
  const accessToken = createAccessToken(user.id, tokenVersion);
  const refreshToken = createRefreshToken(user.id, tokenVersion);
  user.refreshTokenHash = hashToken(refreshToken);
  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: "Login successful.",
    data: buildAuthData(user, accessToken, refreshToken),
  });
});

export const logout = asyncHandler(async (req, res) => {
  const token = req.refreshToken;

  if (!token) {
    throw new ApiError(401, "Refresh token is required.");
  }

  let payload: TokenPayload;

  try {
    payload = verifyToken(token);
  } catch {
    throw new ApiError(401, "Invalid refresh token.");
  }

  const user = await findUserById(payload.sub);

  if (!user || user.tokenVersion !== payload.tokenVersion) {
    throw new ApiError(401, "Invalid refresh token.");
  }

  user.tokenVersion += 1;
  user.refreshTokenHash = "";
  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
});

export const refresh = asyncHandler(async (req, res) => {
  const token = req.refreshToken;

  if (!token) {
    throw new ApiError(401, "Refresh token is required.");
  }

  let payload: TokenPayload;

  try {
    payload = verifyToken(token);
  } catch {
    throw new ApiError(401, "Invalid refresh token.");
  }

  const user = await findUserById(payload.sub);

  if (
    !user ||
    user.tokenVersion !== payload.tokenVersion ||
    user.refreshTokenHash !== hashToken(token)
  ) {
    throw new ApiError(401, "Invalid refresh token.");
  }

  const tokenVersion = user.tokenVersion;
  const accessToken = createAccessToken(user.id, tokenVersion);
  const newRefreshToken = createRefreshToken(user.id, tokenVersion);
  user.refreshTokenHash = hashToken(newRefreshToken);
  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: "Token refreshed successfully.",
    data: {
      token: accessToken,
      refreshToken: newRefreshToken,
    },
  });
});

export const changePassword = asyncHandler(async (req, res) => {
  const parsed = changePasswordSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new ApiError(400, "Validation failed.", true, toFieldErrors(parsed.error.issues));
  }

  const userId = req.userId;

  if (!userId) {
    throw new ApiError(401, "Authentication required.");
  }

  const { currentPassword, newPassword } = parsed.data;
  const user = await findUserById(userId);

  if (!user || !user.isActive) {
    throw new ApiError(401, "User not found.");
  }

  const passwordMatches = await bcrypt.compare(currentPassword, user.passwordHash);

  if (!passwordMatches) {
    throw new ApiError(401, "Current password is incorrect.");
  }

  user.passwordHash = await bcrypt.hash(newPassword, 12);
  user.tokenVersion += 1;
  const accessToken = createAccessToken(user.id, user.tokenVersion);
  const refreshToken = createRefreshToken(user.id, user.tokenVersion);
  user.refreshTokenHash = hashToken(refreshToken);
  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: "Password changed successfully.",
    data: {
      token: accessToken,
      refreshToken,
    },
  });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const parsed = forgotPasswordSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new ApiError(400, "Validation failed.", true, toFieldErrors(parsed.error.issues));
  }

  const { email } = parsed.data;
  const user = await User.findOne({ email }).select(
    "+isActive +resetPasswordTokenHash +resetPasswordExpires",
  );

  if (user?.isActive) {
    const resetToken = createResetToken(user.id);

    user.resetPasswordTokenHash = hashToken(resetToken);
    user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);
    await user.save({ validateBeforeSave: false });
  }

  res.status(200).json({
    success: true,
    message: "Password reset instructions sent to your email.",
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const parsed = resetPasswordSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new ApiError(400, "Validation failed.", true, toFieldErrors(parsed.error.issues));
  }

  const { token, password } = parsed.data;

  let payload: TokenPayload;

  try {
    payload = verifyToken(token);
  } catch {
    throw new ApiError(400, "Invalid or expired password reset token.");
  }

  if (payload.purpose !== "reset") {
    throw new ApiError(400, "Invalid password reset token.");
  }

  const user = await findUserById(payload.sub);

  if (
    !user ||
    !user.isActive ||
    user.resetPasswordTokenHash !== hashToken(token) ||
    !user.resetPasswordExpires ||
    user.resetPasswordExpires.getTime() < Date.now()
  ) {
    throw new ApiError(400, "Invalid or expired password reset token.");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  user.passwordHash = passwordHash;
  user.resetPasswordTokenHash = "";
  user.resetPasswordExpires = null;
  user.tokenVersion += 1;
  const accessToken = createAccessToken(user.id, user.tokenVersion);
  const refreshToken = createRefreshToken(user.id, user.tokenVersion);
  user.refreshTokenHash = hashToken(refreshToken);
  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: "Password reset successfully.",
    data: {
      token: accessToken,
      refreshToken,
    },
  });
});

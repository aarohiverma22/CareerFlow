import asyncHandler from "../../utils/asyncHandler.js";
import ApiError from "../../utils/ApiError.js";
import User from "../auth/user.model.js";
import Profile from "./profile.model.js";
import { updateProfileSchema } from "./profile.validation.js";

const toFieldErrors = (
  issues: { path: (string | number | symbol)[]; message: string }[],
) =>
  issues.map((issue) => ({
    field: issue.path.join("."),
    message: issue.message,
  }));

const getUserId = (req: { userId?: string }): string => {
  if (!req.userId) {
    throw new ApiError(401, "Authentication required.");
  }

  return req.userId;
};

export const getProfile = asyncHandler(async (req, res) => {
  const userId = getUserId(req);

  const user = await User.findById(userId).select("name email").lean();
  const profile = await Profile.findOneAndUpdate(
    { userId },
    { $setOnInsert: { userId } },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
  ).lean();

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  res.status(200).json({
    success: true,
    data: {
      ...profile,
      userId: profile?.userId ?? userId,
      phone: profile?.phone ?? "",
      location: profile?.location ?? "",
      headline: profile?.headline ?? "",
      bio: profile?.bio ?? "",
      linkedInUrl: profile?.linkedInUrl ?? "",
      githubUrl: profile?.githubUrl ?? "",
      portfolioUrl: profile?.portfolioUrl ?? "",
      experience: profile?.experience ?? "",
      workMode: profile?.workMode ?? "",
      preferredLocation: profile?.preferredLocation ?? "",
      skills: profile?.skills ?? "",
      name: user.name,
      email: user.email,
    },
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const userId = getUserId(req);
  const parsed = updateProfileSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new ApiError(400, "Validation failed.", true, toFieldErrors(parsed.error.issues));
  }

  const { name, ...profileFields } = parsed.data;

  if (name !== undefined) {
    await User.findByIdAndUpdate(
      userId,
      { $set: { name } },
      { runValidators: true },
    );
  }

  const profile = await Profile.findOneAndUpdate(
    { userId },
    {
      $set: profileFields,
      $setOnInsert: { userId },
    },
    {
      returnDocument: "after",
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    },
  ).lean();

  res.status(200).json({
    success: true,
    message: "Profile updated successfully.",
    data: {
      ...profile,
      userId: profile?.userId ?? userId,
      phone: profile?.phone ?? "",
      location: profile?.location ?? "",
      headline: profile?.headline ?? "",
      bio: profile?.bio ?? "",
      linkedInUrl: profile?.linkedInUrl ?? "",
      githubUrl: profile?.githubUrl ?? "",
      portfolioUrl: profile?.portfolioUrl ?? "",
      experience: profile?.experience ?? "",
      workMode: profile?.workMode ?? "",
      preferredLocation: profile?.preferredLocation ?? "",
      skills: profile?.skills ?? "",
      ...(name !== undefined ? { name } : {}),
    },
  });
});

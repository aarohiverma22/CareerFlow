import asyncHandler from "../../utils/asyncHandler.js";
import ApiError from "../../utils/ApiError.js";
import Settings from "./settings.model.js";
import { updateSettingsSchema } from "./settings.validation.js";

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

export const getSettings = asyncHandler(async (req, res) => {
  const userId = getUserId(req);

  const settings = await Settings.findOneAndUpdate(
    { userId },
    { $setOnInsert: { userId } },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
  ).lean();

  res.status(200).json({
    success: true,
    data: settings,
  });
});

export const updateSettings = asyncHandler(async (req, res) => {
  const userId = getUserId(req);
  const parsed = updateSettingsSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new ApiError(400, "Validation failed.", true, toFieldErrors(parsed.error.issues));
  }

  const settings = await Settings.findOneAndUpdate(
    { userId },
    {
      $set: parsed.data,
      $setOnInsert: { userId },
    },
    {
      upsert: true,
      returnDocument: "after",
      runValidators: true,
      setDefaultsOnInsert: true,
    },
  ).lean();

  res.status(200).json({
    success: true,
    message: "Settings updated successfully.",
    data: settings,
  });
});

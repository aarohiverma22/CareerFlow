import type { Request } from "express";
import mongoose from "mongoose";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiError from "../../utils/ApiError.js";
import Application from "./application.model.js";
import Interview from "../interview/interview.model.js";
import {
  createApplicationSchema,
  updateApplicationSchema,
  applicationListQuerySchema,
} from "./application.validation.js";

const toFieldErrors = (
  issues: { path: (string | number | symbol)[]; message: string }[],
) =>
  issues.map((issue) => ({
    field: issue.path.join("."),
    message: issue.message,
  }));

const getUserId = (req: Request): string => {
  if (!req.userId) {
    throw new ApiError(401, "Authentication required.");
  }

  return req.userId;
};

const getApplicationId = (req: Request): string => {
  const id = req.params.id;

  if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
    throw new ApiError(400, "Invalid application ID.");
  }

  return id;
};

// POST /api/applications
export const createApplication = asyncHandler(async (req, res) => {
  const userId = getUserId(req);
  const parsed = createApplicationSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new ApiError(400, "Validation failed.", true, toFieldErrors(parsed.error.issues));
  }

  const application = await Application.create({
    ...parsed.data,
    userId,
  });

  res.status(201).json({
    success: true,
    message: "Application created successfully.",
    data: application,
  });
});

// GET /api/applications
export const getApplications = asyncHandler(async (req, res) => {
  const userId = getUserId(req);
  const parsed = applicationListQuerySchema.safeParse(req.query);

  if (!parsed.success) {
    throw new ApiError(400, "Invalid query parameters.", true, toFieldErrors(parsed.error.issues));
  }

  const { page, limit, status, search, sort } = parsed.data;

  const filter: Record<string, unknown> = { userId };

  if (status) {
    filter.status = status;
  }

  if (search) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const searchRegex = new RegExp(escapedSearch, "i");

    filter.$or = [
      { company: searchRegex },
      { jobTitle: searchRegex },
      { location: searchRegex },
    ];
  }

  const sortOrder = sort === "oldest" ? 1 : -1;
  const skip = (page - 1) * limit;

  const [applications, total] = await Promise.all([
    Application.find(filter)
      .sort({ dateApplied: sortOrder, _id: sortOrder })
      .skip(skip)
      .limit(limit)
      .lean(),
    Application.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: applications,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
      hasPreviousPage: page > 1,
    },
  });
});

// GET /api/applications/:id
export const getApplicationById = asyncHandler(async (req, res) => {
  const userId = getUserId(req);
  const id = getApplicationId(req);

  const application = await Application.findOne({
    _id: id,
    userId,
  }).lean();

  if (!application) {
    throw new ApiError(404, "Application not found.");
  }

  res.status(200).json({
    success: true,
    data: application,
  });
});

// PATCH /api/applications/:id
export const updateApplication = asyncHandler(async (req, res) => {
  const userId = getUserId(req);
  const id = getApplicationId(req);
  const parsed = updateApplicationSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new ApiError(400, "Validation failed.", true, toFieldErrors(parsed.error.issues));
  }

  const application = await Application.findOneAndUpdate(
    { _id: id, userId },
    { $set: parsed.data },
    { returnDocument: "after", runValidators: true },
  );

  if (!application) {
    throw new ApiError(404, "Application not found.");
  }

  res.status(200).json({
    success: true,
    message: "Application updated successfully.",
    data: application,
  });
});

// DELETE /api/applications/:id
export const deleteApplication = asyncHandler(async (req, res) => {
  const userId = getUserId(req);
  const id = getApplicationId(req);

  const application = await Application.findOneAndDelete({
    _id: id,
    userId,
  });

  if (!application) {
    throw new ApiError(404, "Application not found.");
  }

  res.status(200).json({
    success: true,
    message: "Application deleted successfully.",
  });
});

// GET /api/applications/analytics
export const getApplicationsAnalytics = asyncHandler(async (req, res) => {
  const userId = getUserId(req);

  const [totalApplications, respondedApplications, pendingOffers, activeInterviews] =
    await Promise.all([
      Application.countDocuments({ userId }),
      Application.countDocuments({
        userId,
        status: { $in: ["Screening", "Interview", "Offer", "Rejected"] },
      }),
      Application.countDocuments({ userId, status: "Offer" }),
      Interview.countDocuments({ userId, status: "Scheduled" }),
    ]);

  const responseRate =
    totalApplications > 0
      ? Math.round((respondedApplications / totalApplications) * 100)
      : 0;

  res.status(200).json({
    success: true,
    data: {
      totalApplications,
      activeInterviews,
      pendingOffers,
      responseRate,
    },
  });
});

// GET /api/applications/pipeline
export const getApplicationPipeline = asyncHandler(async (req, res) => {
  const userId = getUserId(req);

  const counts = await Application.aggregate([
    { $match: { userId } },
    { $group: { _id: "$status", total: { $sum: 1 } } },
  ]);

  const pipeline: Record<string, number> = {};

  for (const count of counts) {
    pipeline[count._id] = count.total;
  }

  res.status(200).json({
    success: true,
    data: pipeline,
  });
});

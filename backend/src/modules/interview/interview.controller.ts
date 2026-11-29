import type { Request } from "express";
import mongoose from "mongoose";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiError from "../../utils/ApiError.js";
import Interview from "./interview.model.js";
import Application from "../applications/application.model.js";
import {
  createInterviewSchema,
  updateInterviewSchema,
  interviewListQuerySchema,
} from "./interview.validation.js";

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

const getInterviewId = (req: Request): string => {
  const id = req.params.id;

  if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
    throw new ApiError(400, "Invalid interview ID.");
  }

  return id;
};

const validateApplicationOwnership = async (
  applicationId: string | null | undefined,
  userId: string,
): Promise<boolean> => {
  if (applicationId === undefined || applicationId === null) {
    return true;
  }

  if (!mongoose.isValidObjectId(applicationId)) {
    return false;
  }

  const application = await Application.exists({
    _id: applicationId,
    userId,
  });

  return Boolean(application);
};

// POST /api/interviews
export const createInterview = asyncHandler(async (req, res) => {
  const userId = getUserId(req);
  const parsed = createInterviewSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new ApiError(400, "Validation failed.", true, toFieldErrors(parsed.error.issues));
  }

  const data = parsed.data;

  const ownsApplication = await validateApplicationOwnership(
    data.applicationId,
    userId,
  );

  if (!ownsApplication) {
    throw new ApiError(400, "The linked application is invalid or unavailable.");
  }

  const interview = await Interview.create({
    ...data,
    applicationId: data.applicationId ?? null,
    userId,
  });

  res.status(201).json({
    success: true,
    message: "Interview created successfully.",
    data: interview,
  });
});

// GET /api/interviews
export const getInterviews = asyncHandler(async (req, res) => {
  const userId = getUserId(req);
  const parsed = interviewListQuerySchema.safeParse(req.query);

  if (!parsed.success) {
    throw new ApiError(400, "Invalid query parameters.", true, toFieldErrors(parsed.error.issues));
  }

  const { page, limit, status, search, from, to, sort } = parsed.data;

  const filter: Record<string, unknown> = { userId };

  if (status) {
    filter.status = status;
  }

  if (search) {
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escaped, "i");

    filter.$or = [
      { title: regex },
      { company: regex },
      { interviewerName: regex },
    ];
  }

  if (from || to) {
    const scheduledAt: Record<string, Date> = {};
    if (from) {
      scheduledAt.$gte = from;
    }
    if (to) {
      scheduledAt.$lte = to;
    }
    filter.scheduledAt = scheduledAt;
  }

  const sortOrder = sort === "oldest" ? 1 : -1;
  const sortField = sort === "upcoming" ? "scheduledAt" : "createdAt";
  const skip = (page - 1) * limit;

  const [interviews, total] = await Promise.all([
    Interview.find(filter)
      .sort({ [sortField]: sortOrder, _id: sortOrder })
      .skip(skip)
      .limit(limit)
      .lean(),
    Interview.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: interviews,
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

// GET /api/interviews/:id
export const getInterviewById = asyncHandler(async (req, res) => {
  const userId = getUserId(req);
  const id = getInterviewId(req);

  const interview = await Interview.findOne({
    _id: id,
    userId,
  }).lean();

  if (!interview) {
    throw new ApiError(404, "Interview not found.");
  }

  res.status(200).json({
    success: true,
    data: interview,
  });
});

// PATCH /api/interviews/:id
export const updateInterview = asyncHandler(async (req, res) => {
  const userId = getUserId(req);
  const id = getInterviewId(req);
  const parsed = updateInterviewSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new ApiError(400, "Validation failed.", true, toFieldErrors(parsed.error.issues));
  }

  const data = parsed.data;

  if (data.applicationId !== undefined) {
    const ownsApplication = await validateApplicationOwnership(
      data.applicationId,
      userId,
    );

    if (!ownsApplication) {
      throw new ApiError(400, "The linked application is invalid or unavailable.");
    }
  }

  const interview = await Interview.findOneAndUpdate(
    { _id: id, userId },
    { $set: data },
    { returnDocument: "after", runValidators: true },
  );

  if (!interview) {
    throw new ApiError(404, "Interview not found.");
  }

  res.status(200).json({
    success: true,
    message: "Interview updated successfully.",
    data: interview,
  });
});

// DELETE /api/interviews/:id
export const deleteInterview = asyncHandler(async (req, res) => {
  const userId = getUserId(req);
  const id = getInterviewId(req);

  const interview = await Interview.findOneAndDelete({
    _id: id,
    userId,
  });

  if (!interview) {
    throw new ApiError(404, "Interview not found.");
  }

  res.status(200).json({
    success: true,
    message: "Interview deleted successfully.",
  });
});

// GET /api/interviews/analytics
export const getInterviewAnalytics = asyncHandler(async (req, res) => {
  const userId = getUserId(req);

  const [totalInterviews, pendingInterviews, completedInterviews] =
    await Promise.all([
      Interview.countDocuments({ userId }),
      Interview.countDocuments({ userId, status: "Scheduled" }),
      Interview.countDocuments({ userId, status: "Completed" }),
    ]);

  res.status(200).json({
    success: true,
    data: {
      totalInterviews,
      pendingInterviews,
      completedInterviews,
    },
  });
});

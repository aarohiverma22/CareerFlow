import asyncHandler from "../../utils/asyncHandler.js";
import ApiError from "../../utils/ApiError.js";
import Application from "../applications/application.model.js";
import Interview from "../interview/interview.model.js";

const getUserId = (req: { userId?: string }): string => {
  if (!req.userId) {
    throw new ApiError(401, "Authentication required.");
  }

  return req.userId;
};

export const getDashboardAnalytics = asyncHandler(async (req, res) => {
  const userId = getUserId(req);

  const [totalApplications, respondedApplications, offersReceived, upcomingInterviews] =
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
      upcomingInterviews,
      offersReceived,
      responseRate,
    },
  });
});

export const getDashboardPipeline = asyncHandler(async (req, res) => {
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

export const getUpcomingInterviews = asyncHandler(async (req, res) => {
  const userId = getUserId(req);

  const upcomingInterviews = await Interview.find({
    userId,
    status: "Scheduled",
  })
    .sort({ scheduledAt: 1, _id: 1 })
    .limit(3)
    .lean();

  res.status(200).json({
    success: true,
    data: upcomingInterviews,
  });
});

export const getRecentApplications = asyncHandler(async (req, res) => {
  const userId = getUserId(req);

  const recentApplications = await Application.find({ userId })
    .sort({ dateApplied: -1, _id: -1 })
    .limit(5)
    .lean();

  res.status(200).json({
    success: true,
    data: recentApplications,
  });
});

export const API_LOGIN_PATHS_NEW = {
  login: "/auth/login",
  signup: "/auth/signup",
  logout: "/auth/logout",
  refresh: "/auth/refresh",
  forgotPasswordRequest: "/auth/forgot-password",
  resetPassword: "/auth/reset-password",
  changePassword: "/auth/change-password",
};

export const API_APPLICATIONS_PATHS_NEW = {
  base: "/applications",
  analytics: "/applications/analytics",
  pipeline: "/applications/pipeline",
};

export const API_INTERVIEWS_PATHS_NEW = {
  base: "/interviews",
  analytics: "/interviews/analytics",
};

export const API_DASHBOARD_PATHS_NEW = {
  analytics: "/dashboard/analytics",
  pipeline: "/dashboard/pipeline",
  upcomingInterviews: "/dashboard/upcoming-interviews",
  recentApplications: "/dashboard/recent-applications",
};

export const API_SETTINGS_PATHS_NEW = {
  base: "/settings",
};

export const API_PROFILE_PATHS_NEW = {
  base: "/profile",
};

export const API_CALENDAR_PATHS_NEW = {
  base: "/calendar",
};

export default API_LOGIN_PATHS_NEW;

import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../modules/auth/login/Login";
import Signup from "../modules/auth/signup/Signup";
import ForgotPassword from "../modules/auth/forgotPassword/ForgotPassword";
import ResetPassword from "../modules/auth/resetPassword/ResetPassword";
import PrivateRoute from "./PrivateRoute";
import AppLayout from "../componenets/layout/AppLayout";
import Dashboard from "../modules/dashboard/Dashboard";
import Application from "../modules/applications/Application";
import Calendar from "../modules/calendar/Calendar";
import Profile from "../modules/profile/Profile";
import Settings from "../modules/settings/Settings";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes - only auth pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Private Routes - protected pages */}
      <Route element={<PrivateRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/applications" element={<Application />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />

          {/* Default */}
          <Route index element={<Navigate to="/dashboard" replace />} />

          {/* Unknown Private Route */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;

import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../store/hooks";

const PrivateRoute = () => {
  const reduxToken = useAppSelector(
    (state) => state.auth.loginData?.data?.token,
  );
  const storedToken = localStorage.getItem("token");

  const token = reduxToken || storedToken;

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;

import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import { getStoredToken } from "../utils/authSession";

const PrivateRoute = () => {
  const reduxToken = useAppSelector((state) => state.auth.loginData?.token);

  const storedToken = getStoredToken();

  const token = reduxToken || storedToken;

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;

import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";

export default function ProtectedRoute() {
  const storeToken = useAuthStore((state) => state.token);

  const token =
    storeToken ||
    localStorage.getItem("skillink_token") ||
    localStorage.getItem("token") ||
    sessionStorage.getItem("token") ||
    localStorage.getItem("accessToken");

  const location = useLocation();

  if (!token) {
    return (
      <Navigate
        to="/login"
        state={{
          from: location,
          requireLogin: true,
        }}
        replace
      />
    );
  }

  return <Outlet />;
}

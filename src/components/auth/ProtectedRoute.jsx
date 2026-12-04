import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore, selectIsLoggedIn } from "../../store/useAuthStore";

export default function ProtectedRoute() {
  const isLoggedIn = useAuthStore(selectIsLoggedIn);
  const location = useLocation();

  if (!isLoggedIn) {
    return (
      <Navigate
        to="/login"
        state={{ from: location, requireLogin: true }}
        replace
      />
    );
  }

  return <Outlet />;
}

import { Navigate, Outlet, useLocation } from "react-router-dom";
import {
  useAuthStore,
  selectIsLoggedIn,
  selectUserRole,
} from "../../store/useAuthStore";

export default function ProtectedRoute({ allowedRoles }) {
  const isLoggedIn = useAuthStore(selectIsLoggedIn);
  const role = useAuthStore(selectUserRole);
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

  if (allowedRoles && !allowedRoles.includes(role)) {
    const destination =
      role === "COMPANY"
        ? "/company/dashboard"
        : role === "ADMIN"
          ? "/admin"
          : "/dashboard";

    return <Navigate to={destination} replace />;
  }

  return <Outlet />;
}

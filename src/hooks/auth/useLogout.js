import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../../api/auth/logout";
import { useAuthStore } from "../../store/useAuthStore";

export function useLogout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const clearAuth = useAuthStore((state) => state.logout);

  const finalizeLocalLogout = () => {
    clearAuth();
    queryClient.clear();
    navigate("/login", { replace: true });
  };

  return useMutation({
    mutationFn: logoutUser,
    onSuccess: finalizeLocalLogout,
    onError: finalizeLocalLogout,
  });
}
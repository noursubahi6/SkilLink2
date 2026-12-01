import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../../api/auth/login";
import { useAuthStore } from "../../store/authStore";

export function useLogin() {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      if (typeof setAuth === "function") {
        setAuth(data);
      }
    },
  });
}
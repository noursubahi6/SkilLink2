import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../../api/auth/login";

const useLogin = (options = {}) => {
  return useMutation({
    mutationFn: loginUser,
    mutationKey: ["loginUser"],
    ...options,
  });
};

export default useLogin;
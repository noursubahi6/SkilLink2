import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../../api/auth/login";

const useLogin = (options = {}) => {
  return useMutation({
    mutationKey: ["loginUser"],
    mutationFn: loginUser,
    ...options,
  });
};

export default useLogin;
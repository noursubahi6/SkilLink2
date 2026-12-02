import { useMutation } from "@tanstack/react-query";
import { registerUser } from "../../api/auth/register";

const useRegister = (options = {}) => {
  return useMutation({
    mutationKey: ["registerUser"],
    mutationFn: registerUser,
    ...options,
  });
};

export default useRegister;
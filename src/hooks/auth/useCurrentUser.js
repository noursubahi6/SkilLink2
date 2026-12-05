
import { getCurrentUser } from "../../api/auth/getCurrentUser";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../../store/useAuthStore";

const useCurrentUser = () => {
  const accessToken = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ["currentUser"],
    queryFn: () => getCurrentUser(accessToken),
    enabled: Boolean(accessToken),
    retry: false,
  });
};

export default useCurrentUser;

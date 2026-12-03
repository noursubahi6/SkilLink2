import { useQuery } from "@tanstack/react-query";
import { getMemberProfile } from "../../api/dashboard/getMemberProfile";

export function useMemberProfile() {
  return useQuery({
    queryKey: ["my-profile"],
    queryFn: getMemberProfile,
    retry: 1,
  });
}
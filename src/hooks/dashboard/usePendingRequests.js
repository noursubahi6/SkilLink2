import { useQuery } from "@tanstack/react-query";
import { getPendingRequests } from "../../api/dashboard/getPendingRequests";

export function usePendingRequests(page = 1, limit = 5) {
  return useQuery({
    queryKey: ["pending-requests", page, limit],
    queryFn: () => getPendingRequests(page, limit),
    retry: 1,
  });
}
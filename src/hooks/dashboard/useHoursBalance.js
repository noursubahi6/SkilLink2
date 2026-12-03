import { useQuery } from "@tanstack/react-query";
import { getHoursBalance } from "../../api/dashboard/getHoursBalance";

export function useHoursBalance() {
  return useQuery({
    queryKey: ["my-hours"],
    queryFn: getHoursBalance,
    retry: 1,
  });
}
import { useQuery } from "@tanstack/react-query";
import { getHoursBalance } from "../../api/dashboard/getHoursBalance";

export function useHoursBalance() {
  return useQuery({
    queryKey: ["my-hours"],
    queryFn: getHoursBalance,
    staleTime: 30 * 1000, // نعتبر البيانات حديثة 30 ثانية لتجنب طلبات مكررة
    retry: 1,
  });
}
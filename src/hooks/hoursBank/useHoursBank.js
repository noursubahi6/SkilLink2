import { useQuery } from "@tanstack/react-query";
import {
  getMyHoursBalance,
  getHourTransactions,
  formatHoursClock,
  formatHoursDisplay,
} from "../../api/hoursBank/hoursApi";

export { formatHoursClock, formatHoursDisplay };

export function useMyHours() {
  return useQuery({
    queryKey: ["hours-bank-balance"],
    queryFn: getMyHoursBalance,
  });
}

export function useHoursBalanceSummary() {
  return useMyHours();
}

export function useHourTransactionsList({ page = 1, limit = 5 } = {}) {
  return useQuery({
    queryKey: ["hours-bank-transactions", { page, limit }],
    queryFn: () => getHourTransactions({ page, limit }),
    placeholderData: (previousData) => previousData,
  });
}
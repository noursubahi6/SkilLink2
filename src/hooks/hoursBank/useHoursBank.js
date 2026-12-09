import { useQuery } from "@tanstack/react-query";
import { getMyHoursBalance } from "../../api/hoursBank/getMyHoursBalance";
import { getHourTransactions } from "../../api/hoursBank/getHourTransactions";
import { formatHoursClock, formatHoursDisplay } from "../../api/hoursBank/hoursHelpers";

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

export function useHoursTransactions(params = { page: 1, limit: 10 }) {
  return useHourTransactionsList(params);
}

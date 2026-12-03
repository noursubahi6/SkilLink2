import { useQuery } from "@tanstack/react-query";
import { getMyHours, getHoursTransactions } from "../../api/hoursBank/getHours";
import { useAuthStore } from "../../store/useAuthStore";

export function useMyHours() {
  const token =
    useAuthStore((state) => state.accessToken) ||
    localStorage.getItem("accessToken");

  return useQuery({
    queryKey: ["my-hours"],
    queryFn: getMyHours,
    enabled: Boolean(token),
  });
}

export function useHoursTransactions(params = { page: 1, limit: 10 }) {
  const token =
    useAuthStore((state) => state.accessToken) ||
    localStorage.getItem("accessToken");

  return useQuery({
    queryKey: ["hours-transactions", params],
    queryFn: () => getHoursTransactions(params),
    enabled: Boolean(token),
  });
}

// دالة مساعدة لتنسيق الرقم إلى صيغة 02:00
export function formatHoursDisplay(hoursValue = 2) {
  const num = Number(hoursValue) || 0;
  const wholeHours = Math.floor(num);
  const minutes = Math.round((num - wholeHours) * 60);
  return `${String(wholeHours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}
import { useQuery } from "@tanstack/react-query";
import { getHoursTransactions } from "../../api/hoursBank/getHours";
import { useAuthStore } from "../../store/useAuthStore";
import { api } from "../../api/axios";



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


export const formatHoursDisplay = (val) => {
  const num = Number(val) || 0;
  const hrs = Math.floor(num);
  const mins = Math.round((num - hrs) * 60);
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
};

export function useMyHours() {
  return useQuery({
    queryKey: ["my-hours"],
    queryFn: async () => {
      const { data } = await api.get("/hours/me");
      return data?.data || data;
    },
  });
}
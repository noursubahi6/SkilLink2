import { api } from "../axios";

export const purchaseHours = async (hours) => {
  const { data } = await api.post("/payments/hours", {
    hours: Number(hours),
  });
  return data?.data || data;
};
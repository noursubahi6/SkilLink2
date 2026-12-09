import { api } from "../axios";

export const getMyPayments = async (params = { page: 1, limit: 10 }) => {
  const { data } = await api.get("/payments/mine", { params });
  return data?.data?.items || data?.data || [];
};
import { api } from "../axios";

export const getMyDisputes = async (params = { page: 1, limit: 20 }) => {
  const { data } = await api.get("/disputes/mine", { params });
  return data?.data?.items || data?.data || [];
};
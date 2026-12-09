import { api } from "../axios";

export const getAgreements = async (params = {}) => {
  const { data } = await api.get("/agreements", { params });
  return data?.data?.items || data?.data || [];
};
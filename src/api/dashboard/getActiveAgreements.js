import { api } from "../axios";

export const getActiveAgreements = async (page = 1, limit = 5) => {
  const { data } = await api.get("/agreements", {
    params: { page, limit },
  });
  return data?.data?.items || [];
};
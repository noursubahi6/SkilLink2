import { api } from "../axios";

export const getBestSuggestions = async (page = 1, limit = 3) => {
  const { data } = await api.get("/matching/suggestions", {
    params: { page, limit },
  });
  return data?.data?.items || data?.data || [];
};
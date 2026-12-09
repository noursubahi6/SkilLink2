import { api } from "../axios";

export const getUserRatings = async (userId, page = 1, limit = 10) => {
  if (!userId) return { items: [], average: null, meta: { total: 0 } };
  const { data } = await api.get(`/ratings/user/${userId}`, {
    params: { page, limit },
  });
  return data?.data || { items: [], average: null, meta: { total: 0 } };
};
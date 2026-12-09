import { api } from "../axios";
import { enrichMembersWithDetails } from "./matchingHelpers";

export const searchPartnersByCategory = async ({
  categoryId,
  page = 1,
  limit = 12,
  sessionType,
} = {}) => {
  if (!categoryId) {
    return { items: [], meta: { page, limit, total: 0, totalPages: 0 } };
  }

  const params = { categoryId: Number(categoryId), page, limit };
  if (sessionType) params.sessionType = sessionType;

  const { data } = await api.get("/matching/search", { params });
  const rawItems = data?.data?.items || data?.data || [];
  const items = await enrichMembersWithDetails(rawItems);

  return {
    items,
    meta: data?.data?.meta || { page, limit, total: items.length, totalPages: 1 },
  };
};
import { api } from "../axios";
import { enrichMembersWithDetails } from "./matchingHelpers";

export const getMutualMatches = async ({
  page = 1,
  limit = 10,
  sessionType,
} = {}) => {
  const params = { page, limit };
  if (sessionType) params.sessionType = sessionType;

  const { data } = await api.get("/matching/suggestions", { params });
  const rawItems = data?.data?.items || data?.data || [];
  const items = await enrichMembersWithDetails(rawItems);

  return {
    items,
    meta: data?.data?.meta || { page, limit, total: items.length, totalPages: 1 },
  };
};
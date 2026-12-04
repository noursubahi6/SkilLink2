import { api } from "../axios";

export const getBestSuggestions = async (page = 1, limit = 3) => {
  const { data } = await api.get("/matching/suggestions", {
    params: { page, limit },
  });
  const items = data?.data?.items || data?.data || [];

  const enriched = await Promise.all(
    items.map(async (item) => {
      const targetUser = item.user || item.partner || item.matchedUser || item;
      const userId =
        targetUser.id ||
        item.userId ||
        item.partnerId ||
        item.matchedUserId;

      if (targetUser.name && (item.offers || item.wants)) {
        return item;
      }

      if (!userId) return item;

      try {
        const res = await api.get(`/users/${userId}`);
        const userData = res.data?.data || res.data;
        return {
          ...item,
          user: userData,
        };
      } catch {
        return item;
      }
    })
  );

  return enriched;
};
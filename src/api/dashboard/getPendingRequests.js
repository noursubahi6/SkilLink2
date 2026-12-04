import { api } from "../axios";

export const getPendingRequests = async (page = 1, limit = 5) => {
  const { data } = await api.get("/requests/received", {
    params: { page, limit },
  });
  const items = data?.data?.items || data?.data || [];

  const enriched = await Promise.all(
    items.map(async (item) => {
      const existingName =
        item.requester?.name ||
        item.sender?.name ||
        item.fromUser?.name ||
        item.partner?.name ||
        item.user?.name ||
        item.requesterName ||
        item.senderName ||
        item.name;

      if (existingName) return item;

      const userId =
        item.requesterId ||
        item.senderId ||
        item.fromUserId ||
        item.userId ||
        item.partnerId;

      if (!userId) return item;

      try {
        const res = await api.get(`/users/${userId}`);
        const userData = res.data?.data || res.data;
        return {
          ...item,
          requester: userData,
        };
      } catch {
        return item;
      }
    })
  );

  return enriched;
};
import { api } from "../axios";
import { pickNumber } from "./hoursHelpers";

export const getHourTransactions = async ({ page = 1, limit = 5 } = {}) => {
  const { data } = await api.get("/hours/transactions", {
    params: { page, limit },
  });

  const container = data?.data || data || {};
  const rawItems = Array.isArray(container?.items)
    ? container.items
    : Array.isArray(container?.transactions)
      ? container.transactions
      : Array.isArray(container)
        ? container
        : [];

  const metaSource = container?.meta || data?.meta || {};
  const total = pickNumber(metaSource.total, container.total, rawItems.length);
  const resolvedLimit = pickNumber(metaSource.limit, container.limit, limit) || limit;
  const totalPages =
    pickNumber(metaSource.totalPages, container.totalPages) || Math.max(1, Math.ceil(total / resolvedLimit));
  const currentPage = pickNumber(metaSource.page, container.page, page) || page;

  return {
    items: rawItems,
    meta: {
      page: currentPage,
      limit: resolvedLimit,
      total,
      totalPages,
    },
  };
};

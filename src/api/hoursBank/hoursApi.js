import { api } from "../axios";

const pickNumber = (...values) => {
  for (const val of values) {
    if (typeof val === "number" && Number.isFinite(val)) return val;
    if (typeof val === "string" && val.trim() !== "" && !Number.isNaN(Number(val))) {
      return Number(val);
    }
  }
  return 0;
};

export const formatHoursClock = (value) => {
  const num = Number(value) || 0;
  const sign = num < 0 ? "-" : "";
  const abs = Math.abs(num);
  const hours = Math.floor(abs);
  const minutes = Math.round((abs - hours) * 60);
  const adjustedHours = minutes === 60 ? hours + 1 : hours;
  const adjustedMinutes = minutes === 60 ? 0 : minutes;
  return `${sign}${String(adjustedHours).padStart(2, "0")}:${String(adjustedMinutes).padStart(2, "0")}`;
};

export const formatHoursDisplay = formatHoursClock;

export const getMyHoursBalance = async () => {
  const { data } = await api.get("/hours/me");
  const payload = data?.data || data || {};

  const availableHours = pickNumber(
    payload.availableHours,
    payload.hoursAvailable,
    payload.available,
    payload.balance,
    0
  );
  const reservedHours = pickNumber(
    payload.reservedHours,
    payload.hoursReserved,
    payload.reserved,
    0
  );
  const totalHours = pickNumber(
    payload.totalHours,
    payload.hoursTotal,
    payload.total,
    availableHours + reservedHours
  );
  const earnedHours = pickNumber(
    payload.earnedHours,
    payload.totalEarned,
    payload.earned,
    payload.creditHours,
    0
  );
  const spentHours = pickNumber(
    payload.spentHours,
    payload.consumedHours,
    payload.totalSpent,
    payload.spent,
    payload.debitHours,
    0
  );

  return {
    ...payload,
    raw: payload,
    available: availableHours,
    hoursAvailable: availableHours,
    availableHours,
    reserved: reservedHours,
    reservedHours,
    total: totalHours,
    totalHours,
    earnedHours,
    spentHours,
    earnedGrowthText:
      payload.earnedGrowthText ||
      payload.growthLabel ||
      (payload.earnedGrowthPercent != null ? `+${payload.earnedGrowthPercent}% هذا الشهر` : "+18% هذا الشهر"),
    completedRequestsCount: pickNumber(
      payload.completedRequestsCount,
      payload.completedCount,
      payload.completedAgreementsCount,
      0
    ),
  };
};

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
    pickNumber(metaSource.totalPages, container.totalPages) ||
    Math.max(1, Math.ceil(total / resolvedLimit));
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
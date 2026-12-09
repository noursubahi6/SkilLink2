import { api } from "../axios";
import { pickNumber } from "./hoursHelpers";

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
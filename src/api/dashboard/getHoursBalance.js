import { api } from "../axios";

const toNumber = (value) => {
  const num = Number(value);
  return Number.isFinite(num) ? num : 0;
};

export const getHoursBalance = async () => {
  const { data } = await api.get("/hours/me");

  // الباك قد يرجع { data: {...} } أو الكائن مباشرة
  const payload = data?.data ?? data ?? {};

  const available = toNumber(payload.available);
  const reserved = toNumber(payload.reserved);
  const total =
    payload.total !== undefined && payload.total !== null
      ? toNumber(payload.total)
      : available + reserved;

  return { total, reserved, available };
};
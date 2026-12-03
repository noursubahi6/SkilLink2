import { api } from "../axios";

export const getHoursBalance = async () => {
  const { data } = await api.get("/hours/me");
  return data?.data || { total: 0, reserved: 0, available: 0 };
};
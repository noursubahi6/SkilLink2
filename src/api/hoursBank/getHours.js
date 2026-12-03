import { api } from "../axios";

// جلب رصيد الساعات الحالي للمستخدم: { total, reserved, available }
export const getMyHours = async () => {
  const { data } = await api.get("/hours/me");
  return data.data;
};

// جلب سجل حركات الساعات (مثل Welcome gift)
export const getHoursTransactions = async ({ page = 1, limit = 10 } = {}) => {
  const { data } = await api.get("/hours/transactions", {
    params: { page, limit },
  });
  return data.data;
};
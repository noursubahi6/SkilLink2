import { api } from "../axios";

// جلب أسعار العضوية المميزة والساعات من الباك إند
export const getPaymentPrices = async () => {
  const { data } = await api.get("/payments/prices");
  return data?.data || data;
};

// الاشتراك في العضوية المميزة
export const subscribePremium = async () => {
  const { data } = await api.post("/payments/premium");
  return data?.data || data;
};

// شراء ساعات إضافية (باقة أو عدد ساعات)
export const purchaseHours = async (hours) => {
  const { data } = await api.post("/payments/hours", {
    hours: Number(hours),
  });
  return data?.data || data;
};

// جلب مدفوعاتي واشتراكاتي
export const getMyPayments = async (params = { page: 1, limit: 10 }) => {
  const { data } = await api.get("/payments/mine", { params });
  return data?.data?.items || data?.data || [];
};
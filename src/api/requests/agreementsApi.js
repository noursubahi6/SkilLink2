import { api } from "../axios";

// جلب قائمة الاتفاقيات
export const getAgreements = async (params = {}) => {
  const { data } = await api.get("/api/agreements", { params });
  return data?.data?.items || data?.data || [];
};

// تأكيد تسليم الخدمة (Deliver)
export const deliverAgreement = async (agreementId) => {
  const { data } = await api.post(`/api/agreements/${agreementId}/deliver`);
  return data?.data || data;
};

// تأكيد استلام الخدمة وتحويل الساعات (Confirm)
export const confirmAgreement = async (agreementId) => {
  const { data } = await api.post(`/api/agreements/${agreementId}/confirm`);
  return data?.data || data;
};

// إلغاء اتفاقية نشطة
export const cancelAgreement = async (agreementId) => {
  const { data } = await api.post(`/api/agreements/${agreementId}/cancel`);
  return data?.data || data;
};

// إنشاء نزاعت / اعتراض على التسليم (Disputes)
export const createDispute = async ({ agreementId, reason }) => {
  const { data } = await api.post("/api/disputes", {
    agreementId: Number(agreementId),
    reason,
  });
  return data?.data || data;
};
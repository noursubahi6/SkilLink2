import { api } from "../axios";

// جلب قائمة الاتفاقيات
export const getAgreements = async (params = {}) => {
  const { data } = await api.get("/agreements", { params });
  return data?.data?.items || data?.data || [];
};

// جلب تفاصيل اتفاقية واحدة (يدعم agreementId أو requestId بدون إظهار 404)
export const getAgreementById = async (idOrRequestId) => {
  const list = await getAgreements({ page: 1, limit: 50 });
  const matched = list.find(
    (ag) =>
      String(ag.id) === String(idOrRequestId) ||
      String(ag.requestId) === String(idOrRequestId) ||
      String(ag.request?.id) === String(idOrRequestId),
  );

  const realId = matched ? matched.id : idOrRequestId;
  const { data } = await api.get(`/agreements/${realId}`);
  return data?.data || data;
};

// تأكيد تسليم الخدمة (Deliver)
export const deliverAgreement = async (agreementId) => {
  const { data } = await api.post(`/agreements/${agreementId}/deliver`);
  return data?.data || data;
};

// تأكيد استلام الخدمة وتحويل الساعات (Confirm)
export const confirmAgreement = async (agreementId) => {
  const { data } = await api.post(`/agreements/${agreementId}/confirm`);
  return data?.data || data;
};

// إلغاء اتفاقية نشطة
export const cancelAgreement = async (agreementId) => {
  const { data } = await api.post(`/agreements/${agreementId}/cancel`);
  return data?.data || data;
};
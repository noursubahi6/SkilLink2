import { api } from "../axios";

// جلب قائمة نزاعاتي
export const getMyDisputes = async (params = { page: 1, limit: 20 }) => {
  const { data } = await api.get("/disputes/mine", { params });
  return data?.data?.items || data?.data || [];
};

// جلب تفاصيل نزاع محدد حسب ID النزاع أو ID الاتفاقية
export const getDisputeDetails = async ({ disputeId, agreementId }) => {
  if (disputeId) {
    const { data } = await api.get(`/disputes/${disputeId}`);
    return data?.data || data;
  }

  if (agreementId) {
    const list = await getMyDisputes({ page: 1, limit: 50 });
    const matched = list.find(
      (d) =>
        String(d.agreementId) === String(agreementId) ||
        String(d.agreement?.id) === String(agreementId)
    );
    if (matched) {
      const { data } = await api.get(`/disputes/${matched.id}`);
      return data?.data || data;
    }
  }

  return null;
};

// إنشاء اعتراض على التسليم (POST /disputes)
export const createDispute = async ({ agreementId, reason }) => {
  const { data } = await api.post("/disputes", {
    agreementId: Number(agreementId),
    reason,
  });
  return data?.data || data;
};

// رد المزود على الاعتراض (POST /disputes/{id}/reply)
export const replyToDispute = async ({ disputeId, reply }) => {
  const { data } = await api.post(`/disputes/${disputeId}/reply`, {
    reply,
  });
  return data?.data || data;
};
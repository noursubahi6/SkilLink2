import { api } from "../axios";

// جلب تقييمات عضو معين مع المتوسط والعدد الإجمالي
export const getUserRatings = async (userId, page = 1, limit = 10) => {
  if (!userId) return { items: [], average: null, meta: { total: 0 } };
  const { data } = await api.get(`/ratings/user/${userId}`, {
    params: { page, limit },
  });
  return data?.data || { items: [], average: null, meta: { total: 0 } };
};

// جلب تقييم اتفاقية محددة
export const getAgreementRating = async (agreementId) => {
  if (!agreementId) return null;
  const { data } = await api.get(`/ratings/agreement/${agreementId}`);
  return data?.data || data;
};

// إضافة تقييم جديد بعد انتهاء جلسة التبادل
export const createRating = async (payload) => {
  // payload: { agreementId: number, stars: number, comment: string }
  const { data } = await api.post("/ratings", payload);
  return data?.data || data;
};
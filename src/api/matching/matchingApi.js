import { api } from "../axios";

// 1. جلب التطابقات المتبادلة المقترحة
export const getMutualMatches = async ({
  page = 1,
  limit = 10,
  sessionType,
} = {}) => {
  const params = { page, limit };
  if (sessionType) params.sessionType = sessionType;

  const { data } = await api.get("/matching/suggestions", { params });
  return {
    items: data?.data?.items || [],
    meta: data?.data?.meta || { page, limit, total: 0, totalPages: 0 },
  };
};

// 2. البحث والفلترة بالتصنيف (categoryId إلزامي في السيرفر)
export const searchPartnersByCategory = async ({
  categoryId,
  page = 1,
  limit = 12,
  sessionType,
} = {}) => {
  if (!categoryId) {
    return { items: [], meta: { page, limit, total: 0, totalPages: 0 } };
  }

  const params = { categoryId: Number(categoryId), page, limit };
  if (sessionType) params.sessionType = sessionType;

  const { data } = await api.get("/matching/search", { params });
  return {
    items: data?.data?.items || [],
    meta: data?.data?.meta || { page, limit, total: 0, totalPages: 0 },
  };
};
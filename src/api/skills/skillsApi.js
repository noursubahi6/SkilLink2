import { api } from "../axios";

// جلب التصنيفات
export const getCategories = async () => {
  const { data } = await api.get("/categories");
  return data?.data?.items || data?.data || [];
};

// جلب مهارات المستخدم الحالي
export const getMySkills = async () => {
  const { data } = await api.get("/skills/me");
  return data?.data?.items || data?.data || [];
};

// إضافة مهارة واحدة (OFFER أو WANT)
export const createSkill = async ({ categoryId, kind, description }) => {
  const { data } = await api.post("/skills", {
    categoryId: Number(categoryId),
    kind,
    description,
  });
  return data?.data || data;
};

// تعديل مهارة
export const updateSkill = async ({ skillId, categoryId, description }) => {
  const { data } = await api.patch(`/skills/${skillId}`, {
    categoryId: Number(categoryId),
    description,
  });
  return data?.data || data;
};

// حذف مهارة
export const deleteSkill = async (skillId) => {
  const { data } = await api.delete(`/skills/${skillId}`);
  return data?.data || data;
};
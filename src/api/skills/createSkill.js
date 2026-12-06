import { api } from "../axios";

export const createSkill = async ({ categoryId, kind, description }) => {
  const { data } = await api.post("/skills", {
    categoryId: Number(categoryId),
    kind,
    description,
  });
  return data?.data || data;
};

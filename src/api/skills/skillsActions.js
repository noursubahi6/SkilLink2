import { api } from "../axios";

export const updateSkill = async ({ id, ...payload }) => {
  const { data } = await api.patch(`/skills/${id}`, payload);
  return data?.data || data;
};

export const deleteSkill = async (id) => {
  const { data } = await api.delete(`/skills/${id}`);
  return data?.data || data;
};
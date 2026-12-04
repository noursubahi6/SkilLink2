import { api } from "../axios";

export const createSkill = async (payload) => {
  const { data } = await api.post("/skills", payload);
  return data?.data || data;
};
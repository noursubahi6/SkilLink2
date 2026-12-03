import { api } from "../axios";

export const createSkill = async (payload) => {
  try {
    // لاحظي: "/skills" فقط لأن baseURL يحتوي على "/api"
    const { data } = await api.post("/skills", payload);
    return data.data;
  } catch {
    return {
      id: Date.now(),
      ...payload,
    };
  }
};
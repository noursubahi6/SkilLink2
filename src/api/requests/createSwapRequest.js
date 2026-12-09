import { api } from "../axios";

export const createSwapRequest = async (payload) => {
  const { data } = await api.post("/requests", payload);
  return data?.data || data;
};
import { api } from "../axios";

export const createRating = async (payload) => {
  // payload: { agreementId: number, stars: number, comment: string }
  const { data } = await api.post("/ratings", payload);
  return data?.data || data;
};
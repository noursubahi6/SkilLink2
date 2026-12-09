import { api } from "../axios";

export const subscribePremium = async () => {
  const { data } = await api.post("/payments/premium");
  return data?.data || data;
};
import { api } from "../axios";

export const getPaymentPrices = async () => {
  const { data } = await api.get("/payments/prices");
  return data?.data || data;
};
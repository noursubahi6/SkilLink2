import { api } from "../axios";

export const getRequestById = async (requestId) => {
  const { data } = await api.get(`/requests/${requestId}`);
  return data?.data || data;
};
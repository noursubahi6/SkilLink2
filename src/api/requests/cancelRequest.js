import { api } from "../axios";

export const cancelRequest = async (requestId) => {
  const { data } = await api.post(`/requests/${requestId}/cancel`);
  return data?.data || data;
};
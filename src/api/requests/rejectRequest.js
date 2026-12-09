import { api } from "../axios";

export const rejectRequest = async (requestId) => {
  const { data } = await api.post(`/requests/${requestId}/reject`);
  return data?.data || data;
};
import { api } from "../axios";

export const declineRequestOffer = async (requestId) => {
  const { data } = await api.post(`/requests/${requestId}/decline-offer`);
  return data?.data || data;
};
import { api } from "../axios";

export const createSwapRequest = async (payload) => {
  const { data } = await api.post("/requests", payload);
  return data?.data || data;
};

export const acceptRequest = async (requestId) => {
  const { data } = await api.post(`/requests/${requestId}/accept`);
  return data?.data || data;
};

export const rejectRequest = async (requestId) => {
  const { data } = await api.post(`/requests/${requestId}/reject`);
  return data?.data || data;
};

export const cancelRequest = async (requestId) => {
  const { data } = await api.post(`/requests/${requestId}/cancel`);
  return data?.data || data;
};

export const declineRequestOffer = async (requestId) => {
  const { data } = await api.post(`/requests/${requestId}/decline-offer`);
  return data?.data || data;
};

export const sendRequestOffer = async ({ requestId, hours, deliveryDays, sessionType }) => {
  const payload = {
    hours: Number(hours),
    deliveryDays: Math.min(90, Math.max(1, Math.round(Number(deliveryDays)))),
    sessionType: sessionType === "IN_PERSON" ? "IN_PERSON" : "ONLINE",
  };

  const { data } = await api.post(`/requests/${requestId}/offer`, payload);
  return data?.data || data;
};

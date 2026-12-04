import { api } from "../axios";

const extractItems = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data?.items)) return payload.data.items;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  return [];
};

export const getReceivedRequests = async (params = { page: 1, limit: 10 }) => {
  const { data } = await api.get("/requests/received", { params });
  return extractItems(data);
};

export const getSentRequests = async (params = { page: 1, limit: 10 }) => {
  const { data } = await api.get("/requests/sent", { params });
  return extractItems(data);
};

export const getRequestById = async (requestId) => {
  const { data } = await api.get(`/requests/${requestId}`);
  return data?.data || data;
};
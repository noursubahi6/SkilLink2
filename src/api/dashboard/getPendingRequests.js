import { api } from "../axios";

export const getPendingRequests = async (page = 1, limit = 5) => {
  const { data } = await api.get("/requests/received", {
    params: { page, limit },
  });
  return data?.data?.items || [];
};
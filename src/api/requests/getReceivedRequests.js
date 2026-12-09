import { api } from "../axios";
import { extractItems } from "./requestHelpers";

export const getReceivedRequests = async (params = { page: 1, limit: 10 }) => {
  const { data } = await api.get("/requests/received", { params });
  return extractItems(data);
};
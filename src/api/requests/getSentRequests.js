import { api } from "../axios";
import { extractItems } from "./requestHelpers";

export const getSentRequests = async (params = { page: 1, limit: 10 }) => {
  const { data } = await api.get("/requests/sent", { params });
  return extractItems(data);
};
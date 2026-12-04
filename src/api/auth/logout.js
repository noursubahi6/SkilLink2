import { api } from "../axios";

export const logoutUser = async () => {
  const { data } = await api.post("/auth/logout");
  return data?.data || data;
};
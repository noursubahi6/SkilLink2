import { api } from "../axios";

export const getMemberProfile = async () => {
  const { data } = await api.get("/users/me");
  return data?.data || data;
};
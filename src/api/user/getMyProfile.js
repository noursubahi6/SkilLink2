import { api } from "../axios";

export const getMyProfile = async () => {
  const { data } = await api.get("/users/me");
  return data?.data || data;
};
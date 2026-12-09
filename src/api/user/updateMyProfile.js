import { api } from "../axios";

export const updateMyProfile = async (payload) => {
  const { data } = await api.patch("/users/me", payload);
  return data?.data || data;
};
import { api } from "../axios";

export const getMyProfile = async () => {
  const { data } = await api.get("/users/me");
  return data?.data || data;
};

export const updateMyProfile = async (payload) => {
  const { data } = await api.patch("/users/me", payload);
  return data?.data || data;
};

export const uploadMyAvatar = async (file) => {
  const formData = new FormData();
  formData.append("avatar", file);
  const { data } = await api.post("/users/me/avatar", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data?.data || data;
};
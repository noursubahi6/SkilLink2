import { api } from "../axios";

export const uploadMyAvatar = async (file) => {
  const formData = new FormData();
  formData.append("avatar", file);

  const { data } = await api.post("/users/me/avatar", formData, {
    headers: {
      "Content-Type": undefined,
    },
  });

  return data?.data || data;
};
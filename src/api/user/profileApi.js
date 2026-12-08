import { api } from "../axios";

const BACKEND_ORIGIN = (
  import.meta.env.VITE_API_URL || "https://skillink-backend-production.up.railway.app/api"
).replace(/\/api\/?$/, "");

export const resolveAvatarUrl = (avatarUrl) => {
  if (!avatarUrl || typeof avatarUrl !== "string") return null;
  if (avatarUrl.startsWith("http://") || avatarUrl.startsWith("https://") || avatarUrl.startsWith("blob:")) {
    return avatarUrl;
  }
  const normalizedPath = avatarUrl.startsWith("/") ? avatarUrl : `/${avatarUrl}`;
  return `${BACKEND_ORIGIN}${normalizedPath}`;
};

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
    headers: {
      "Content-Type": undefined,
    },
  });

  return data?.data || data;
};

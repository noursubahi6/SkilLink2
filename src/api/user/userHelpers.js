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

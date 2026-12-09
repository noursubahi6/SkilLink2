import { api } from "../axios";

const BACKEND_URL = "https://skillink-backend-production.up.railway.app";

const formatImageUrl = (rawUrl) => {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  if (rawUrl.startsWith("http")) return rawUrl;
  return `${BACKEND_URL}${rawUrl.startsWith("/") ? "" : "/"}${rawUrl}`;
};

export const getCategoriesWithSkills = async () => {
  const { data } = await api.get("/categories");
  const items = data?.data?.items || data?.data || [];

  return items.map((cat) => ({
    id: cat.id,
    name: cat.name,
    skills: (cat.subSkills || cat.skills || []).map((sub) => ({
      id: sub.id,
      title: sub.name || sub.title,
      imageUrl: formatImageUrl(sub.imageUrl || sub.image),
      categoryId: cat.id,
      categoryName: cat.name,
    })),
  }));
};

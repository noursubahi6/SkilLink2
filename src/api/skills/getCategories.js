import { api } from "../axios";

const DEFAULT_CATEGORIES_WITH_SKILLS = [
  {
    id: 1,
    name: "لغات",
    skills: ["تعليم الإنجليزية", "اللغة العربية", "الألمانية", "الإسبانية", "الفرنسية", "التركية", "الإيطالية", "الروسية", "الصينية"],
  },
  {
    id: 2,
    name: "تصميم",
    skills: ["تصميم الشعارات", "تصميم الواجهات", "المونتاج", "الهوية البصرية"],
  },
  {
    id: 3,
    name: "طبخ",
    skills: ["الطبخ المنزلي", "الحلويات", "المخبوزات", "الطبخ الصحي"],
  },
  {
    id: 4,
    name: "عزف",
    skills: ["البيانو", "الغيتار", "الإيقاع", "العزف على العود"],
  },
  {
    id: 5,
    name: "برمجة",
    skills: ["تحليل البيانات", "برمجة الجوال", "الأمن الرقمي", "تطوير المواقع"],
  },
  {
    id: 6,
    name: "خياطة",
    skills: ["الخياطة الأساسية", "التطريز", "تفصيل الملابس"],
  },
];

export const getCategoriesWithSkills = async () => {
  try {
    // لاحظي: "/categories" فقط لأن baseURL يحتوي على "/api"
    const { data } = await api.get("/categories");
    const apiCategories = data?.data || [];

    if (!apiCategories.length) return DEFAULT_CATEGORIES_WITH_SKILLS;

    return apiCategories
      .filter((cat) => !cat.isHidden)
      .map((cat) => {
        const matched = DEFAULT_CATEGORIES_WITH_SKILLS.find(
          (d) => d.name === cat.name || d.id === cat.id
        );

        // استخراج أسماء المهارات سواء أرسلها الباك إند كـ Array of Objects أو Array of Strings
        const normalizedSkills =
          cat.skills?.length > 0
            ? cat.skills.map((s) => (typeof s === "string" ? s : s.name))
            : matched?.skills || [cat.name];

        return {
          id: cat.id,
          name: cat.name,
          skills: normalizedSkills,
        };
      });
  } catch {
    return DEFAULT_CATEGORIES_WITH_SKILLS;
  }
};
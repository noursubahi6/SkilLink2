export const NAV_LINKS = [
  { id: "home", label: "الرئيسية", path: "/" },
  { id: "explore-skills", label: "استكشاف المهارات", path: "/skills" },
  { id: "my-requests", label: "بنك الساعات", path: "/hours-bank" },
  { id: "time-bank", label: "التبادلات", path: "/discover" },
  { id: "seasons", label: "طلبات وعروض", path: "/requests" },
  { id: "membership", label: "اختر عضويتك", path: "/membership" },
];

// الروابط تذهب فقط للصفحات الموجودة فعلياً في التطبيق
export const FOOTER_PLATFORM_LINKS = [
  { id: "explore-skills", label: "استكشاف المهارات", path: "/skills" },
  { id: "skill-exchange", label: "تبادل المهارات", path: "/discover" },
  { id: "membership", label: "العضوية والباقات", path: "/membership" },
  { id: "company-register", label: "تسجيل الشركات", path: "/register" },
];

// العناصر بدون مسارات فارغة (تفتح القسم التعريفي في الصفحة الرئيسية أو تبقى غير قابلة للانتقال لصفحة 404)
export const FOOTER_SUPPORT_LINKS = [
  { id: "safety-charter", label: "ميثاق الأمان والضمان", path: "/#safety" },
  { id: "faq", label: "الأسئلة الشائعة وقواعد التقييم", path: "/#faq" },
  { id: "terms-privacy", label: "شروط الاستخدام وسياسة الخصوصية", path: "/#faqw"  },
  { id: "support-team", label: "تواصل مع فريق الدعم الفني", path: "mailto:skillink@gmail.com", isExternal: true },
];

export const FOOTER_CONTACT_ITEMS = [
  {
    id: "phone",
    label: "رقم الهاتف:",
    value: "+966 11 456 7890",
    href: "tel:+966114567890",
    icon: "Phone",
  },
  {
    id: "email",
    label: "البريد الإلكتروني:",
    value: "skillink@gmail.com",
    href: "mailto:skillink@gmail.com",
    icon: "Mail",
  },
  {
    id: "website",
    label: "الموقع الرسمي:",
    value: "www.skillink.com",
    href: "#top",
    icon: "Globe",
  },
];

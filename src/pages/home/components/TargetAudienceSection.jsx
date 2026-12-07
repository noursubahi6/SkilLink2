import { motion } from "framer-motion";
import {
  Briefcase,
  Rocket,
  GraduationCap,
  HeartHandshake,
  Sparkles,
  Building2,
} from "lucide-react";
import AudienceCard from "./AudienceCard";

const AUDIENCE_ITEMS = [
  {
    number: "01",
    icon: Briefcase,
    title: "الباحثون عن ترقية سيرتهم الذاتية",
    description:
      "اكتسب مهارات عملية وتطبيقية عبر جلسات تبادل مباشرة مع ممارسين، ووثّق خبراتك الجديدة في ملفك الشخصي.",
    tags: ["تحسين السيرة الذاتية", "مقابلات تقنية", "أدوات رقمية"],
  },
  {
    number: "02",
    icon: Rocket,
    title: "رواد الأعمال وأصحاب المشاريع الناشئة",
    description:
      "طوّر هويتك، موقعك، أو خطتك التسويقية عبر تبادل خبراتك المتخصصة مقابل خدمات تكمل مشروعك دون ضغط مالي.",
    tags: ["الهوية البصرية", "التسويق الرقمي", "نماذج العمل"],
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "الطلاب والخريجون الجدد",
    description:
      "حوّل معرفتك الأكاديمية أو لغتك أو مهاراتك التقنية إلى ساعات رصيد تتعلم بها مهارات السوق العملية.",
    tags: ["اللغة الإنجليزية", "البرمجة والبيانات", "الإرشاد المهني"],
  },
  {
    number: "04",
    icon: Sparkles,
    title: "أصحاب الهوايات والمهارات الإبداعية",
    description:
      "شارك شغفك في التصوير أو الكتابة أو التصميم أو التعليق الصوتي، وتعلم في المقابل مهارات جديدة تثري شغفك.",
    tags: ["التصوير والمونتاج", "الكتابة الإبداعية", "التصميم"],
  },
  {
    number: "05",
    icon: HeartHandshake,
    title: "المتطوعون وصنّاع الأثر المجتمعي",
    description:
      "انضم إلى مجتمع تكافلي يقدّر الوقت والمعرفة، وساهم في نشر العلم والتمكين داخل مجتمعك العربي.",
    tags: ["الإرشاد والتوجيه", "التدريب التعاوني", "الأثر المجتمعي"],
  },
  {
    number: "06",
    icon: Building2,
    title: "الفرق والجهات الداعمة للتعلم",
    description:
      "وفّر لفرقك أو منتسبيك مساحة مرنة لتبادل المعرفة الداخلية وتطوير الكفاءات بروح التعاون والمشاركة.",
    tags: ["تطوير الفرق", "ورش العمل", "تبادل الخبرات"],
  },
];

export default function TargetAudienceSection() {
  return (
    <section
      id="target-audience"
      dir="rtl"
      className="w-full bg-[#FFFFFF] py-16 sm:py-20 border-b border-[#EEF1F6]"
    >
      <div className="skillink-container max-w-[1200px] flex flex-col gap-12">
        {/* رأس القسم مطابق للصورة */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center max-w-[740px] mx-auto"
        >
          {/* شارة مجتمع متنوع وشامل */}
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF0FF] border border-[#DFE4FF] px-4 py-1.5 mb-5">
            <span className="h-2 w-2 rounded-full bg-[#FFC629] shrink-0" />
            <span className="font-sans text-xs font-bold text-[#3B4C9B]">
              مجتمع متنوع وشامل
            </span>
          </div>

          {/* العنوان الرئيسي مع إبراز «مهارة بمهارة» وخط ذهبي منحني */}
          <h2 className="m-0 font-heading text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] leading-[1.35]">
            لمن صُممت منصة{" "}
            <span className="relative inline-block text-[#0B2D7A]">
              «مهارة بمهارة»
              <svg
                viewBox="0 0 220 14"
                aria-hidden="true"
                className="w-full h-[10px] mt-0.5 overflow-visible"
                fill="none"
              >
                <path
                  d="M4 9.5C68 2.5 152 2.5 216 9.5"
                  stroke="#F5B82E"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            ؟
          </h2>

          {/* النص الوصفي */}
          <p className="mt-4 mb-0 font-sans text-xs sm:text-sm md:text-[15px] leading-7 text-[#64748B]">
            سواء كنت تبحث عن ترقية سيرتك الذاتية، بناء مشروعك الناشئ، أو تنمية
            هواية مدفوعة؛ ستجد بيئة خصبة ترحب بك وبخبراتك.
          </p>

          {/* الفاصل الزخرفي السفلي: خطان ذهبيان وبينهما نقطة */}
          <div
            aria-hidden="true"
            className="mt-6 flex items-center justify-center gap-3 w-48"
          >
            <span className="h-[1px] flex-1 bg-[#E7D3A1]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#EAB308] shrink-0" />
            <span className="h-[1px] flex-1 bg-[#E7D3A1]" />
          </div>
        </motion.div>

        {/* شبكة الفئات */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 rounded-[20px] overflow-hidden border border-[#E8ECF4] bg-[#FFFFFF] shadow-[0_8px_28px_rgba(11,45,122,0.04)]">
          {AUDIENCE_ITEMS.map((item, index) => (
            <AudienceCard
              key={item.number}
              number={item.number}
              icon={item.icon}
              title={item.title}
              description={item.description}
              tags={item.tags}
              className={`!bg-[#FFFFFF] border-[#EEF1F6] ${
                index % 3 !== 2 ? "lg:border-l" : ""
              } ${index < 3 ? "border-b" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
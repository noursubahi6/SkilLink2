import { motion } from "framer-motion";
import { Briefcase, Rocket, GraduationCap, HeartHandshake, Sparkles, Building2 } from "lucide-react";
import AudienceCard from "./AudienceCard";

const AUDIENCE_ITEMS = [
  {
    number: "01",
    icon: Briefcase,
    title: "الباحثون عن ترقية سيرتهم الذاتية",
    description: "اكتسب مهارات عملية وتطبيقية عبر جلسات تبادل مباشرة مع ممارسين، ووثّق خبراتك الجديدة في ملفك الشخصي.",
    tags: ["تحسين السيرة الذاتية", "مقابلات تقنية", "أدوات رقمية"],
  },
  {
    number: "02",
    icon: Rocket,
    title: "رواد الأعمال وأصحاب المشاريع الناشئة",
    description: "طوّر هويتك، موقعك، أو خطتك التسويقية عبر تبادل خبراتك المتخصصة مقابل خدمات تكمل مشروعك دون ضغط مالي.",
    tags: ["الهوية البصرية", "التسويق الرقمي", "نماذج العمل"],
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "الطلاب والخريجون الجدد",
    description: "حوّل معرفتك الأكاديمية أو لغتك أو مهاراتك التقنية إلى ساعات رصيد تتعلم بها مهارات السوق العملية.",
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
    description: "انضم إلى مجتمع تكافلي يقدّر الوقت والمعرفة، وساهم في نشر العلم والتمكين داخل مجتمعك العربي.",
    tags: ["الإرشاد والتوجيه", "التدريب التعاوني", "الأثر المجتمعي"],
  },
  {
    number: "06",
    icon: Building2,
    title: "الفرق والجهات الداعمة للتعلم",
    description: "وفّر لفرقك أو منتسبيك مساحة مرنة لتبادل المعرفة الداخلية وتطوير الكفاءات بروح التعاون والمشاركة.",
    tags: ["تطوير الفرق", "ورش العمل", "تبادل الخبرات"],
  },
];

const headerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.05,
    },
  },
};

const headerItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const cardCellVariants = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function TargetAudienceSection() {
  return (
    <section
      id="target-audience"
      dir="rtl"
      className="w-full bg-bg-neutral dark:bg-surface-elevated py-12 sm:py-16 lg:py-20 border-b border-border-subtle transition-colors duration-200"
    >
      <div className="skillink-container max-w-[1200px] flex flex-col gap-8 sm:gap-12">
        <motion.div
          variants={headerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col items-center text-center max-w-[740px] mx-auto px-2"
        >
          <motion.div
            variants={headerItemVariants}
            className="inline-flex items-center gap-2 rounded-full bg-baby-blue dark:bg-surface border border-border-subtle px-3.5 sm:px-4 py-1.5 mb-4 sm:mb-5"
          >
            <motion.span
              animate={{ scale: [1, 1.35, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-2 rounded-full bg-golden-yellow shrink-0"
            />
            <span className="font-sans text-[11px] sm:text-xs font-bold text-primary-blue">مجتمع متنوع وشامل</span>
          </motion.div>

          <motion.h2
            variants={headerItemVariants}
            className="m-0 font-heading text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-ink-black dark:text-text-primary leading-[1.35]"
          >
            لمن صُممت منصة{" "}
            <span className="relative inline-block text-primary-blue">
              «مهارة بمهارة»
              <svg
                viewBox="0 0 220 14"
                aria-hidden="true"
                className="w-full h-[8px] sm:h-[10px] mt-0.5 overflow-visible"
                fill="none"
              >
                <motion.path
                  d="M4 9.5C68 2.5 152 2.5 216 9.5"
                  stroke="var(--golden-yellow)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </span>
            ؟
          </motion.h2>

          <motion.p
            variants={headerItemVariants}
            className="mt-3.5 sm:mt-4 mb-0 font-sans text-xs sm:text-sm md:text-[15px] leading-6 sm:leading-7 text-text-secondary"
          >
            سواء كنت تبحث عن ترقية سيرتك الذاتية، بناء مشروعك الناشئ، أو تنمية هواية مدفوعة؛ ستجد بيئة خصبة ترحب بك
            وبخبراتك.
          </motion.p>

          <motion.div
            variants={headerItemVariants}
            aria-hidden="true"
            className="mt-5 sm:mt-6 flex items-center justify-center gap-3 w-36 sm:w-48"
          >
            <span className="h-[1px] flex-1 bg-border-strong" />
            <span className="h-1.5 w-1.5 rounded-full bg-golden-yellow shrink-0" />
            <span className="h-[1px] flex-1 bg-border-strong" />
          </motion.div>
        </motion.div>

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 rounded-[20px] overflow-hidden border border-border-subtle bg-surface-elevated dark:bg-bg-neutral shadow-[0_8px_28px_rgba(11,45,122,0.04)]"
        >
          {AUDIENCE_ITEMS.map((item, index) => (
            <motion.div
              key={item.number}
              variants={cardCellVariants}
              whileHover={{
                y: -3,
                transition: { type: "spring", stiffness: 300, damping: 24 },
              }}
              className={`h-full border-border-subtle ${
                index % 2 === 0 ? "md:border-l lg:border-l-0" : ""
              } ${index % 3 !== 2 ? "lg:border-l" : ""} ${
                index < AUDIENCE_ITEMS.length - 1 ? "border-b" : ""
              } ${index >= AUDIENCE_ITEMS.length - 2 ? "md:border-b-0" : ""} ${
                index >= AUDIENCE_ITEMS.length - 3 ? "lg:border-b-0" : ""
              }`}
            >
              <AudienceCard
                number={item.number}
                icon={item.icon}
                title={item.title}
                description={item.description}
                tags={item.tags}
                className="h-full"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

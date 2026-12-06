import { motion } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  Rocket,
  Palette,
  Lightbulb,
  Building2,
} from "lucide-react";
import Eyebrow from "../../../components/ui/Eyebrow";
import SectionHeader from "../../../components/ui/SectionHeader";
import AudienceCard from "./AudienceCard";

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function TargetAudienceSection() {
  const audiences = [
    {
      number: "01",
      icon: GraduationCap,
      title: "الطلاب والخريجون الجدد.",
      description:
        "يملكون مهارات تقنية ولغوية حديثة ووفرة في الوقت ولكن بميزانية محدودة. فرصة ذهبية لبناء بورتفوليو عمل حقيقي عبر خدمة زملائهم وتلقي تدريب متخصص في المقابل.",
      tags: ["مراجعة السيرة الذاتية", "تحسين الإنجليزية"],
    },
    {
      number: "02",
      icon: Briefcase,
      title: "المستقلون ورواد العمل الحر.",
      description:
        "يحتاج المستقل أحياناً لتدقيق قانوني، كتابة نصوص، أو تحسين محركات البحث لموقعه. بدلاً من استنزاف مدفآته النقدية، يقايض ساعات من مهاراته الخاصة لتلبية نواقصه.",
      tags: ["تصميم وتطوير", "عقود واستشارات"],
    },
    {
      number: "03",
      icon: Rocket,
      title: "أصحاب المشاريع والشركات الناشئة.",
      description:
        "في مرحلة الانطلاق الأولى (Bootstrapping) تكون السيولة شحيحة. يوفر بنك الساعات رافعة لإنشاء الهوية البصرية، صياغة دراسات الجدوى، والاستشارات التسويقية.",
      tags: ["مصفحة أولية", "إنجاز بكثبان نمو"],
    },
    {
      number: "04",
      icon: Palette,
      title: "الشغوفون بتعلم الهوايات الجديدة",
      description:
        "الراغبون في تعلم الخط العربي، العزف، مهارات الطبخ المنزلي، زراعة الأسطح، أو التصوير الفوتوغرافي. تعلم ما تحب في جلسات إنسانية وودودة ملهمة.",
      tags: ["عزف وخط عربي", "تصوير وفنون"],
    },
    {
      number: "05",
      icon: Lightbulb,
      title: "أصحاب الخبرة والمتقاعدون",
      description:
        "شارك خبراتك المتكاملة وانقل معرفتك للآخرين، واكتسب مهارات جديدة تفتح لك آفاقاً مختلفة.",
      tags: ["تعلم مهارات جديدة", "مشاركة الخبرات"],
    },
    {
      number: "06",
      icon: Building2,
      title: "الشركات والمؤسسات",
      description:
        "تتيح المنصة للشركات تبادل مهارات موظفيها من خلال باقات مخصصة تعزز التعاون والتطوير المهني.",
      tags: ["بناء فرق متكاملة", "تبادل الخبرات"],
    },
  ];

  return (
    <section dir="rtl" className="py-section-y bg-surface-elevated">
      <div className="skillink-container flex flex-col gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeader
            align="center"
            size="lg"
            eyebrow={<Eyebrow>مجتمع متنوع وشامل</Eyebrow>}
            title="لمن صُممت منصة"
            highlightText="«مهارة بمهارة»؟"
            highlightColor="var(--golden-yellow)"
            titleColor="var(--text-primary)"
            highlightUnderline={false}
            description="سواء كنت تبحث عن ترقية سيرتك الذاتية، بناء مشروعك الناشئ، أو تنمية هواية مدفونة؛ ستجد بيئة خصبة ترحب بك وبخبراتك."
            showDivider={true}
          />
        </motion.div>

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="border-y border-border-subtle bg-border-subtle grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px]"
        >
          {audiences.map((item) => (
            <motion.div
              key={item.number}
              variants={cardVariants}
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative hover:z-10 bg-surface-elevated transition-shadow hover:shadow-[0_12px_30px_-10px_rgba(11,45,122,0.12)]"
            >
              <AudienceCard
                number={item.number}
                icon={item.icon}
                title={item.title}
                description={item.description}
                tags={item.tags}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
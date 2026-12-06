import { motion } from "framer-motion";
import { Scale, Ban, ShieldCheck } from "lucide-react";
import SectionHeader from "../../../components/ui/SectionHeader";
import PillarCard from "./PillarCard";

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function TimeBankSection() {
  const pillars = [
    {
      id: "equal-time",
      icon: Scale,
      title: "ساعة تعليم = ساعة تعلم",
      description:
        "المهارات متساوية في القيمة الجوهرية. ساعة يقضيها حرفي في تدريب الخياطة أو النجارة تعادل ساعة يقضيها مستشار مالي أو مبرمج سحابي.",
      badgeText: "تحدي تحقيق توازن عادل",
    },
    {
      id: "zero-fees",
      icon: Ban,
      title: "صفر مضاربات وأعباء",
      description:
        "تحرر تماماً من عوائق السيولة وحسابات الدفع الإلكتروني المعقدة. لا أحد يطلب منك بطاقة ائتمانية؛ رصيدك يُبنى فقط مما تشاركه من شغف ومعرفة مع رفاق المجتمع.",
      badgeText: "اكتفاء ذاتي تشاركي",
    },
    {
      id: "escrow-trust",
      icon: ShieldCheck,
      title: "توثيق وضمان معتمد",
      description:
        "كل اتفاقية تبادل تحظى بحماية تلقائية: يُحجز الرصيد في حساب وسيط (Escrow) ولا يُحرر في دفتر الحسابات إلا بعد مصادقة كلا الطرفين وتقييم تجربة الاستفادة.",
      badgeText: "حفظ حقوق الجميع",
    },
  ];

  return (
    <section className="py-section-y bg-surface-elevated">
      <div className="skillink-container flex flex-col gap-[50px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeader
            align="center"
            title="كيف يعمل «بنك الساعات» دون مضاربات مالية؟"
            description="أسسنا المنصة على مبدأ المساواة الزمنية: ساعة من وقتك في تعليم أي مهارة تعادل بالضبط ساعة من وقت خبير آخر. لا نعتمد المعايير الرأسمالية المجهدة بل نحتفي بالقيمة الإنسانية المتبادلة."
          />
        </motion.div>

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-[30px]"
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.id}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.015 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="h-full"
            >
              <PillarCard
                icon={pillar.icon}
                title={pillar.title}
                description={pillar.description}
                badgeText={pillar.badgeText}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default TimeBankSection;
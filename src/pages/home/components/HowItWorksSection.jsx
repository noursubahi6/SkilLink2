import { motion } from "framer-motion";
import {
  UserPlus,
  Handshake,
  Clock,
  CheckCircle2,
  ShieldCheck,
  Star,
  ChevronLeft,
} from "lucide-react";
import Eyebrow from "../../../components/ui/Eyebrow";
import SectionHeader from "../../../components/ui/SectionHeader";
import Button from "../../../components/ui/Button";
import StepItem from "./StepItem";

const stepsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.2,
    },
  },
};

const stepItemVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.94 },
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

export default function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      icon: UserPlus,
      description:
        "أضف مهاراتك التي تجيد تقديمها، وحدد المهارات التي ترغب بتعلمها واكتسابها لتفعيل محرك المطابقة الفوري.",
      badgeText: "هدية ترحيبية ساعتان رصيد",
      badgeIcon: CheckCircle2,
      theme: "blue",
    },
    {
      number: "02",
      icon: Handshake,
      description:
        "استكشف مهارات الآخرين، وابحث عن شريك يناسبك، واتفقوا على عدد الساعات وطبيعة التبادل (أونلاين أو وجهاً لوجه).",
      badgeText: "حفظ الساعات في الضمان (Escrow)",
      badgeIcon: ShieldCheck,
      theme: "orange",
    },
    {
      number: "03",
      icon: Clock,
      description:
        "بعد اكتمال التبادل، أودع رصيد الساعات في محفظتك لتتمكن من استخدامه مع أي عضو في المجتمع لتعلم أي مهارة.",
      badgeText: "تقييم متبادل وبناء السمعة",
      badgeIcon: Star,
      theme: "yellow",
    },
  ];

  return (
    <section dir="rtl" className="py-section-y bg-surface-elevated" id="how-it-works">
      <div className="skillink-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="bg-surface/70 border border-border-subtle rounded-[16px] overflow-hidden"
        >
          <div className="px-6 sm:px-10 lg:px-14 pt-12 pb-8 flex flex-col gap-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center gap-3 max-w-[672px] mx-auto"
            >
              <Eyebrow>آلية العمل التكافلية • بلا مال، ساعة بساعة</Eyebrow>

              <SectionHeader
                align="center"
                title="رحلة التبادل في ثلاث خطوات بسيطة"
                description="صممنا تجربة سلسة وعادلة تضمن حفظ وقتك وتكافؤ مهاراتك من أول تسجيل وحتى إيداع رصيدك في بنك الساعات."
              />
            </motion.div>

            <div className="relative pt-6 pb-4">
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: 1 }}
                className="hidden md:block absolute top-[98px] right-[16%] left-[16%] h-[1.5px] bg-gradient-to-l from-primary-blue/40 via-accent-orange/40 to-golden-yellow/50"
              />

              <motion.div
                variants={stepsContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12"
              >
                {steps.map((step) => (
                  <motion.div
                    key={step.number}
                    variants={stepItemVariants}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  >
                    <StepItem
                      number={step.number}
                      icon={step.icon}
                      description={step.description}
                      badgeText={step.badgeText}
                      badgeIcon={step.badgeIcon}
                      theme={step.theme}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="border-t border-border-subtle px-6 sm:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div className="flex items-center gap-2.5 text-right">
              <div className="w-7 h-7 rounded-full bg-primary-blue/10 text-primary-blue flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <p className="font-sans text-xs sm:text-[13px] text-text-secondary m-0">
                <strong className="font-bold text-text-primary">
                  قاعدة العدالة التكافلية:{" "}
                </strong>
                ساعة تدريب في أي مهارة = ساعة رصيد في محفظتك دون أي فروقات مالية.
              </p>
            </div>

            <motion.div whileHover={{ x: -4 }} transition={{ duration: 0.2 }}>
              <Button
                to="/skills"
                size="sm"
                className="!bg-transparent !shadow-none !text-golden-yellow font-sans text-xs sm:text-[13px] font-bold px-2 hover:opacity-80 shrink-0"
              >
                <span>استكشف دليل التبادل الكامل</span>
                <ChevronLeft className="w-4 h-4 shrink-0" />
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
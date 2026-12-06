import React from "react";
import { motion } from "framer-motion";
import Eyebrow from "../../../components/ui/Eyebrow";
import SectionHeader from "../../../components/ui/SectionHeader";
import Button from "../../../components/ui/Button";
import SkillLinkIcon from "../../../components/ui/SkillLinkIcon";
import StatCard from "../../../components/ui/StatCard";
import HeroMetricsBar from "./HeroMetricsBar";
import heroImg from "../../../assets/hero-exchange.png";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-surface-elevated border-b border-border-subtle/60 shadow-[0_14px_34px_rgba(55,48,170,0.10)] mb-6">
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.32, 0.48, 0.32],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -top-20 -right-20 w-[380px] h-[380px] rounded-full bg-secondary-blue/35 blur-[100px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1.08, 0.96, 1.08],
          opacity: [0.3, 0.45, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -bottom-24 -left-20 w-[400px] h-[400px] rounded-full bg-secondary-blue/35 blur-[100px]"
      />

      <div className="skillink-container relative z-10 py-10 lg:py-14">
        <div className="grid grid-cols-1 xl:grid-cols-12 items-center gap-10 xl:gap-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full xl:col-span-7 flex flex-col items-start gap-6 py-2"
          >
            <motion.div variants={fadeUpVariants} className="w-full">
              <SectionHeader
                align="right"
                size="lg"
                eyebrow={
                  <Eyebrow iconName="Code2" color="var(--primary-blue)">
                    شبكة التبادل المعرفي التكافلي الأولى عربياً
                  </Eyebrow>
                }
                title={
                  <>
                    علّمني الإنجليزية وأصمّم لك
                    <br />
                    هويتك البصرية..
                  </>
                }
                highlightText="تبادل المهارات بلا مال!"
                highlightBlock={true}
                description="المنصة التشاركية الأولى التي تتيح لك تعلم ومشاركة المعرفة والخدمات الاحترافية دون الحاجة للنقود. كل ساعة تقدمها لتعليم غيرك تُسجّل لك كرصيد في «بنك الساعات» لتنفقها في تعلم أي مهارة ترغب بها بحرية كاملة وتكافؤ إنساني نبيل."
              />
            </motion.div>

            <motion.div variants={fadeUpVariants} className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1">
              <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button
                  to="/discover"
                  variant="primary"
                  size="md"
                  className="h-[44px] px-6 rounded-[10px] font-bold hover:brightness-95 transition-all"
                >
                  <span>ابدأ التبادل الآن مجاناً</span>
                  <SkillLinkIcon name="ArrowLeft" size={17} strokeWidth={2.3} />
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button
                  to="/skills"
                  variant="primary"
                  size="md"
                  className="h-[44px] px-7 rounded-[10px] font-bold hover:brightness-95 transition-all"
                >
                  اكتشف المهارات
                </Button>
              </motion.div>
            </motion.div>

            <motion.div variants={fadeUpVariants} className="w-full">
              <HeroMetricsBar />
            </motion.div>
          </motion.div>

          <div className="w-full xl:col-span-5 flex flex-col gap-20">
            <motion.div
              initial={{ opacity: 0, x: -35, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                animate={{ y: [0, -9, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.02 }}
                className="w-full rounded-2xl overflow-hidden bg-surface border border-border-subtle/80 shadow-[0_12px_30px_-8px_rgba(11,45,122,0.12)]"
              >
                <img
                  src={heroImg}
                  alt="تبادل المهارات والمعرفة في Skil-Link"
                  className="w-full h-[300px] sm:h-[360px] object-cover"
                />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
            >
              <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                <StatCard
                  iconName="Gift"
                  iconColor="var(--accent-orange)"
                  label="رصيد ترحيبي مجاني"
                  value="02:00 ساعة"
                  valueColor="var(--ink-black)"
                  reverseText={true}
                />
              </motion.div>

              <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                <StatCard
                  iconName="Scale"
                  iconColor="var(--primary-blue)"
                  label="مبدأ العدالة التامة"
                  value="ساعة = ساعة"
                  valueColor="var(--ink-black)"
                  reverseText={true}
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

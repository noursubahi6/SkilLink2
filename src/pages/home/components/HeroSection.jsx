import { motion } from "framer-motion";
import Eyebrow from "../../../components/ui/Eyebrow";
import SectionHeader from "../../../components/ui/SectionHeader";
import Button from "../../../components/ui/Button";
import SkillLinkIcon from "../../../components/ui/SkillLinkIcon";
import StatCard from "../../../components/ui/StatCard";
import HeroMetricsBar from "./HeroMetricsBar";
import heroImg from "../../../assets/hero-exchange.png";

// Brand mark used beside the Arabic network label.
function ExchangeBrandMark() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="block w-full h-full"
      fill="none"
    >
      <circle cx="32" cy="32" r="32" fill="#3929A8" />
      <path
        d="M37.5 12.5L51 26L37.5 39.5V31.5H24.5L18 25H37.5V12.5Z"
        fill="white"
      />
      <path
        d="M26.5 51.5L13 38L26.5 24.5V32.5H39.5L46 39H26.5V51.5Z"
        fill="white"
      />
    </svg>
  );
}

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
    <section
      className="relative isolate overflow-hidden bg-surface-elevated border-b border-border-subtle/60 shadow-[0_14px_34px_rgba(55,48,170,0.10)] mb-6"
      style={{
        backgroundImage: `
          radial-gradient(
            ellipse 48% 78% at 100% 0%,
            rgba(124, 199, 255, 0.38) 0%,
            rgba(124, 199, 255, 0.20) 38%,
            rgba(124, 199, 255, 0.07) 66%,
            transparent 100%
          ),
          radial-gradient(
            ellipse 52% 78% at 0% 100%,
            rgba(124, 199, 255, 0.40) 0%,
            rgba(124, 199, 255, 0.21) 40%,
            rgba(124, 199, 255, 0.07) 68%,
            transparent 100%
          )
        `,
      }}
    >
      {/* Animated blue glow in the top-right corner */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.68, 0.92, 0.68],
          x: [0, -10, 0],
          y: [0, 8, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -top-[230px] -right-[220px] w-[650px] h-[580px] rounded-[48%] blur-[75px] bg-[radial-gradient(ellipse,rgba(124,199,255,0.42)_0%,rgba(124,199,255,0.20)_48%,transparent_76%)]"
      />

      {/* Animated blue glow in the bottom-left corner */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1.05, 1, 1.05],
          opacity: [0.72, 0.96, 0.72],
          x: [0, 12, 0],
          y: [0, -8, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -bottom-[250px] -left-[230px] w-[700px] h-[600px] rounded-[48%] blur-[80px] bg-[radial-gradient(ellipse,rgba(124,199,255,0.44)_0%,rgba(124,199,255,0.21)_48%,transparent_76%)]"
      />

      {/* Extra soft edge haze to keep the blue fade visible on all themes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[100px] right-0 w-[55%] h-[320px] rounded-full opacity-70 blur-[55px] bg-[radial-gradient(ellipse,rgba(174,222,255,0.40),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[130px] left-0 w-[55%] h-[350px] rounded-full opacity-75 blur-[60px] bg-[radial-gradient(ellipse,rgba(174,222,255,0.44),transparent_70%)]"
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
                  <Eyebrow color="var(--primary-blue)" showDot={false}>
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-flex w-[19px] h-[19px] rounded-full overflow-hidden shrink-0">
                        <ExchangeBrandMark />
                      </span>
                      <span>شبكة التبادل المعرفي التكافلي الأولى عربياً</span>
                    </span>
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

            <motion.div
              variants={fadeUpVariants}
              className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1"
            >
              <motion.div
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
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

              <motion.div
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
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
              transition={{
                duration: 0.75,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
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
              transition={{
                duration: 0.65,
                delay: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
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

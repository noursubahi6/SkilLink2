import { motion } from "framer-motion";
import { BadgeCheck, UserPlus, Search } from "lucide-react";
import Eyebrow from "../../../components/ui/Eyebrow";
import SectionHeader from "../../../components/ui/SectionHeader";
import Button from "../../../components/ui/Button";
import WelcomeGiftCard from "./WelcomeGiftCard";
import { useAuthStore, selectIsLoggedIn } from "../../../store/useAuthStore";

const contentVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.15,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function HomeCtaSection() {
  const isLoggedIn = useAuthStore(selectIsLoggedIn);

  return (
    <section dir="rtl" className="py-section-y bg-surface-elevated">
      <div className="skillink-container">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="bg-surface-elevated border border-border-subtle rounded-[24px] p-6 sm:p-10 lg:p-14 shadow-[0_14px_40px_rgba(11,45,122,0.07)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <motion.div
              variants={contentVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="lg:col-span-7 flex flex-col items-start gap-5 text-right"
            >
              <motion.div variants={fadeUpVariants}>
                <Eyebrow className="!text-golden-yellow !border-golden-yellow/30">
                  <span className="inline-flex items-center gap-1.5 text-golden-yellow">
                    <BadgeCheck className="w-4 h-4 shrink-0" />
                    <span>التسجيل مجاني 100% وبدون أي عمولات خفية</span>
                  </span>
                </Eyebrow>
              </motion.div>

              <motion.div variants={fadeUpVariants} className="w-full">
                <SectionHeader
                  align="right"
                  size="md"
                  title={
                    <>
                      مهارتك هي عملتك الحقيقية..
                      <br />
                      انضم إلى مجتمع «مهارة بمهارة» اليوم وابدأ
                      <br />
                      رحلتك التبادلية!
                    </>
                  }
                  description="لا تجعل نقص السيولة المالية عائقاً أمام تطورك المهني أو شغفك الشخصي. الآلاف من الخبراء، والطلاب، والمصممين، والحرفيين بانتظار تبادل خبراتهم معك الآن."
                />
              </motion.div>

              <motion.div variants={fadeUpVariants} className="pt-1">
                <motion.div
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  <Button
                    to={isLoggedIn ? "/discover" : "/login"}
                    size="lg"
                    className="!bg-primary-blue !text-white rounded-xl px-7 font-sans text-sm font-bold hover:opacity-90 shadow-xs gap-2"
                  >
                    {isLoggedIn ? <Search className="w-4 h-4 shrink-0" /> : <UserPlus className="w-4 h-4 shrink-0" />}
                    <span>{isLoggedIn ? "استكشف التبادلات الآن" : "أنشئ حسابك وابدأ التبادل"}</span>
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.02, rotate: 0.5 }}
              >
                <WelcomeGiftCard />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

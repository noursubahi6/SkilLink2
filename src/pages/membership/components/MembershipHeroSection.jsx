import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { useMyHours, formatHoursDisplay } from "../../../hooks/hoursBank/useHoursBank";
import { useMyProfile } from "../../../hooks/user/useProfile";

export default function MembershipHeroSection() {
  const { data: hoursData, isLoading: isHoursLoading, isError: isHoursError } = useMyHours();
  const { data: profileData, isLoading: isProfileLoading } = useMyProfile();

  const rawAvailable =
    hoursData?.available ??
    hoursData?.hoursAvailable ??
    hoursData?.data?.available ??
    hoursData?.data?.hoursAvailable ??
    profileData?.hoursAvailable;

  const isLoading = isHoursLoading && isProfileLoading;
  const isValidBalance =
    !isLoading && rawAvailable !== undefined && rawAvailable !== null && !Number.isNaN(Number(rawAvailable));

  const formattedHours = isValidBalance ? formatHoursDisplay(Number(rawAvailable)) : "--:--";

  return (
    <section className="relative overflow-hidden w-full bg-primary-blue text-white py-10 sm:py-14 lg:py-16 transition-colors duration-200">
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.12, 0.24, 0.12], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-secondary-blue/20 blur-3xl"
      />

      <div className="skillink-container relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8 lg:gap-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.12 },
            },
          }}
          className="flex flex-col gap-3 sm:gap-3.5 max-w-2xl text-right"
        >
          <motion.nav
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
            }}
            aria-label="مسار الصفحة"
            className="font-sans text-xs text-white/75 flex items-center gap-1.5"
          >
            <Link to="/" className="hover:text-white transition-colors">
              الرئيسية
            </Link>
            <span>‹</span>
            <span className="font-bold text-white">الخطط والعضوية</span>
          </motion.nav>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="font-heading text-2xl sm:text-4xl lg:text-[40px] font-extrabold text-white leading-tight m-0"
          >
            الخطط والعضوية
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="font-sans text-xs sm:text-sm lg:text-[15px] text-white/85 leading-relaxed m-0"
          >
            اكتشف خيارات العضوية والباقات التي تساعدك على تطوير تجربتك في تبادل المهارات، وزيادة رصيد ساعاتك، والوصول
            إلى مزايا حصرية مصممة لنموك المهني.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -32, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4, scale: 1.015 }}
          className="w-full sm:w-[370px] lg:w-[400px] bg-surface-elevated text-text-primary rounded-[22px] p-5 sm:p-6 shadow-xl border border-border-subtle flex flex-col gap-5 shrink-0"
        >
          <div className="flex items-start justify-between gap-3 sm:gap-4">
            <div className="flex flex-col gap-1.5 min-w-0">
              <span className="font-sans text-xs font-medium text-text-muted">رصيد الساعات الحالي</span>

              <div className="flex items-center gap-2 flex-wrap">
                <span
                  dir="ltr"
                  className={`font-heading text-xl sm:text-2xl lg:text-[26px] font-extrabold text-primary-blue whitespace-nowrap ${
                    isLoading ? "animate-pulse" : ""
                  }`}
                >
                  {formattedHours}
                </span>

                <span className="font-heading text-sm sm:text-base lg:text-lg font-bold text-primary-blue whitespace-nowrap">
                  ساعة متاحة
                </span>

                <span className="px-2.5 py-0.5 rounded-full bg-baby-blue dark:bg-surface text-primary-blue font-sans text-[11px] font-bold whitespace-nowrap shrink-0">
                  {isHoursError && !isValidBalance ? "غير متاح" : "نشط"}
                </span>
              </div>
            </div>

            <motion.div
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-baby-blue dark:bg-surface text-primary-blue flex items-center justify-center shrink-0"
            >
              <Clock className="w-5 h-5" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
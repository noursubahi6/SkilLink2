import { motion } from "framer-motion";
import { Clock, ArrowLeft } from "lucide-react";
import Button from "./Button";
import { useHoursBalance } from "../../hooks/dashboard/useHoursBalance";

const formatHoursDisplay = (value) => {
  const totalMinutes = Math.round((Number(value) || 0) * 60);
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
};

const cardBase =
  "w-full bg-[#0B2D7A] !text-white rounded-[20px] p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-lg relative overflow-hidden";

export default function HoursBalanceCard({ historyTo = "/time-bank", showHistoryButton = true }) {
  const { data, isLoading, isError, refetch, isFetching } = useHoursBalance();

  if (isLoading) {
    return (
      <div dir="rtl" className={`${cardBase} animate-pulse`} aria-busy="true">
        <div className="h-6 w-32 rounded-full bg-white/15" />
        <div className="h-10 w-40 rounded-lg bg-white/15" />
        <div className="h-2 w-full rounded-full bg-white/15" />
        {showHistoryButton && <div className="h-9 w-full rounded-xl bg-white/15" />}
      </div>
    );
  }

  if (isError) {
    return (
      <motion.div
        dir="rtl"
        role="alert"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`${cardBase} items-start`}
      >
        <p className="font-sans text-sm font-bold text-white m-0">تعذّر تحميل رصيد الساعات</p>
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => refetch()}
          disabled={isFetching}
          className="px-4 py-2 rounded-xl bg-golden-yellow text-[#0B2D7A] font-sans text-xs font-bold cursor-pointer hover:opacity-90 disabled:opacity-60"
        >
          {isFetching ? "جاري المحاولة..." : "إعادة المحاولة"}
        </motion.button>
      </motion.div>
    );
  }

  const available = Number(data?.available) || 0;
  const reserved = Number(data?.reserved) || 0;
  const total = Number(data?.total) || available + reserved;
  const availablePercent = total > 0 ? Math.min(100, Math.round((available / total) * 100)) : 0;

  return (
    <motion.div
      dir="rtl"
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className={cardBase}
    >
      <div
        aria-hidden="true"
        className="w-40 h-40 rounded-full bg-white/10 absolute -left-12 -top-12 pointer-events-none"
      />

      <div className="flex items-center justify-between gap-2 relative z-10">
        <div className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full">
          <motion.span
            animate={{ rotate: [0, 12, -12, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center justify-center"
          >
            <Clock className="w-3.5 h-3.5 text-golden-yellow shrink-0" />
          </motion.span>
          <span className="font-sans text-xs font-bold text-white">رصيد ساعاتك</span>
        </div>

        <span className="font-sans text-[11px] text-white/80 underline">تفاصيل الرصيد</span>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-baseline gap-2 relative z-10"
      >
        <span dir="ltr" className="font-sans text-3xl sm:text-4xl font-extrabold text-golden-yellow tracking-wider">
          {formatHoursDisplay(available)}
        </span>
        <span className="font-sans text-xs text-white/85">ساعة متاحة</span>
      </motion.div>

      <div className="flex flex-col gap-2 relative z-10">
        <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${availablePercent}%` }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-golden-yellow"
          />
        </div>

        <div className="flex items-center justify-between text-[11px] font-sans text-white/90">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-golden-yellow" />
            متاح للإنفاق: {formatHoursDisplay(available)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-sky-300" />
            محجوز في اتفاقيات: {formatHoursDisplay(reserved)}
          </span>
        </div>
      </div>

      {showHistoryButton && (
        <div className="pt-2 border-t border-white/15 flex items-center justify-between gap-3 relative z-10">
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="shrink-0">
            <Button
              to="/hours-bank"
              size="sm"
              className="group !rounded-full !bg-golden-yellow !text-[#0B2D7A] hover:opacity-90 font-bold px-4 gap-1"
            >
              <span>بنك الساعات</span>
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
            </Button>
          </motion.div>

          <p className="font-sans text-[10px] sm:text-[11px] text-white/80 leading-snug m-0 text-left">
            وقتك هو عملتك. كل ساعة تقدمها تصبح ساعة تتعلم بها.
          </p>
        </div>
      )}
    </motion.div>
  );
}

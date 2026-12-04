import { Clock, Wallet, ArrowLeft } from "lucide-react";
import Button from "./Button";
import { useHoursBalance } from "../../hooks/dashboard/useHoursBalance";

const formatHoursDisplay = (value) => {
  const totalMinutes = Math.round((Number(value) || 0) * 60);
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
};

const cardBase =
  "w-full bg-primary-blue !text-white rounded-[20px] p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-lg relative overflow-hidden";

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
      <div dir="rtl" role="alert" className={`${cardBase} items-start`}>
        <p className="font-sans text-sm font-bold text-white m-0">تعذّر تحميل رصيد الساعات</p>
        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="px-4 py-2 rounded-xl bg-golden-yellow text-[#0b2d7a] font-sans text-xs font-bold cursor-pointer hover:opacity-90 disabled:opacity-60"
        >
          {isFetching ? "جاري المحاولة..." : "إعادة المحاولة"}
        </button>
      </div>
    );
  }

  const available = Number(data?.available) || 0;
  const reserved = Number(data?.reserved) || 0;
  const total = Number(data?.total) || available + reserved;
  const availablePercent = total > 0 ? Math.min(100, Math.round((available / total) * 100)) : 0;

  return (
    <div dir="rtl" className={cardBase}>
      <div
        aria-hidden="true"
        className="w-40 h-40 rounded-full bg-white/10 absolute -left-12 -top-12 pointer-events-none"
      />

      <div className="flex items-center justify-between gap-2 relative z-10">
        <div className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full">
          <Wallet className="w-3.5 h-3.5 text-golden-yellow shrink-0" />
          <span className="font-sans text-xs font-bold text-white">رصيدك الحالي</span>
        </div>

        <span className="font-sans text-[11px] text-white/80">بنك الساعات</span>
      </div>

      <div className="flex items-baseline justify-between gap-3 relative z-10">
        <div>
          <span className="font-sans text-3xl sm:text-4xl font-extrabold text-golden-yellow tracking-wider">
            {formatHoursDisplay(available)}
          </span>
          <span className="font-sans text-xs text-white/85 mr-2">ساعة متاحة</span>
        </div>

        <div className="text-left font-sans text-xs text-white">
          <span className="block text-[11px] text-white/75">الإجمالي</span>
          <strong>{total} ساعات</strong>
        </div>
      </div>

      <div className="flex flex-col gap-2 relative z-10">
        <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
          <div
            className="h-full rounded-full bg-golden-yellow transition-all duration-300"
            style={{ width: `${availablePercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] font-sans text-white/90">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-golden-yellow" />
            متاح: {available} س
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3 text-secondary-blue" />
            محجوز للاتفاقيات: {reserved} س
          </span>
        </div>
      </div>

      {showHistoryButton && (
        <div className="pt-1 relative z-10">
          <Button
            to={historyTo}
            size="sm"
            className="w-full !rounded-xl !bg-golden-yellow !text-[#0b2d7a] hover:opacity-90 font-bold"
          >
            <span>سجل الساعات</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Button>
        </div>
      )}
    </div>
  );
}

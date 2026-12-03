import { Clock, Wallet, ArrowLeft } from "lucide-react";
import Button from "../ui/Button";

export default function HoursBalanceCard({
  available = 0,
  reserved = 0,
  total = 0,
  historyTo = "/time-bank",
  showHistoryButton = true,
}) {
  const safeTotal = Number(total) || Number(available) + Number(reserved) || 1;
  const availablePercent = Math.min(
    100,
    Math.round((Number(available) / safeTotal) * 100)
  );

  // تنسيق الساعات بصيغة 04:30 أو رقم الساعات
  const formatHoursDisplay = (val) => {
    const num = Number(val) || 0;
    const hrs = Math.floor(num);
    const mins = Math.round((num - hrs) * 60);
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
  };

  return (
    <div
      dir="rtl"
      className="w-full bg-primary-blue text-white rounded-[20px] p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-[0_12px_30px_rgba(55,48,170,0.18)] relative overflow-hidden"
    >
      {/* زخرفة دائرية خفيفة */}
      <div
        aria-hidden="true"
        className="w-40 h-40 rounded-full bg-secondary-blue/15 absolute -left-12 -top-12 pointer-events-none"
      />

      {/* الشريط العلوي للبطاقة */}
      <div className="flex items-center justify-between gap-2 relative z-10">
        <div className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full">
          <Wallet className="w-3.5 h-3.5 text-golden-yellow shrink-0" />
          <span className="font-sans text-xs font-bold text-white">
            رصيدك الحالي
          </span>
        </div>

        <span className="font-sans text-[11px] text-white/75">
          بنك الساعات
        </span>
      </div>

      {/* الرقم الكبير للساعات المتاحة */}
      <div className="flex items-baseline justify-between gap-3 relative z-10">
        <div>
          <span className="font-sans text-3xl sm:text-4xl font-extrabold text-golden-yellow tracking-wider">
            {formatHoursDisplay(available)}
          </span>
          <span className="font-sans text-xs text-white/80 mr-2">
            ساعة متاحة
          </span>
        </div>

        <div className="text-left font-sans text-xs text-white/85">
          <span className="block text-[11px] text-white/65">الإجمالي</span>
          <strong>{Number(total) || 0} ساعات</strong>
        </div>
      </div>

      {/* شريط التقدم وتوزيع المتاح والمحجوز */}
      <div className="flex flex-col gap-2 relative z-10">
        <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full rounded-full bg-golden-yellow transition-all duration-300"
            style={{ width: `${availablePercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] font-sans text-white/80">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-golden-yellow" />
            متاح: {Number(available) || 0} س
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3 text-secondary-blue" />
            محجوز للاتفاقيات: {Number(reserved) || 0} س
          </span>
        </div>
      </div>

      {/* زر سجل الساعات باستخدام مكون Button المعتمد */}
      {showHistoryButton && (
        <div className="pt-1 relative z-10">
          <Button
            to={historyTo}
            size="sm"
            className="w-full !rounded-xl !bg-golden-yellow !text-primary-blue hover:opacity-90 font-bold"
          >
            <span>سجل الساعات</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Button>
        </div>
      )}
    </div>
  );
}
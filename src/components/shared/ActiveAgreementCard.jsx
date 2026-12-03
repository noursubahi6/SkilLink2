import Button from "../ui/Button";

export default function ActiveAgreementCard({
  agreement,
  onConfirm,
  isConfirming = false,
}) {
  const partnerName =
    agreement.partner?.name ||
    agreement.provider?.name ||
    agreement.name ||
    "شريك التبادل";
  const avatarUrl = agreement.partner?.avatar || agreement.avatar;
  const initial = partnerName.trim().charAt(0) || "ش";

  const skillTitle =
    agreement.skill?.title ||
    agreement.skill?.description ||
    agreement.skillTitle ||
    "جلسة تبادل مهارة";
  const hoursCount = agreement.hours || 2;
  const isWaitingConfirm = agreement.status === "DELIVERED";

  // شريط المراحل الأربع كما في التصميم
  const activeSteps = isWaitingConfirm ? 3 : 2;
  const stepColor = isWaitingConfirm ? "bg-golden-yellow" : "bg-primary-blue";

  return (
    <article
      dir="rtl"
      className="bg-surface-elevated border border-border-subtle rounded-[18px] p-4 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs"
    >
      {/* 1. اليمين: صورة العضو + الاسم + المهارة والساعات */}
      <div className="flex items-center gap-3.5 min-w-0">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={partnerName}
            className="w-12 h-12 rounded-full object-cover shrink-0 border border-border-subtle"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-primary-blue text-white font-sans font-bold text-sm flex items-center justify-center shrink-0">
            {initial}
          </div>
        )}

        <div className="min-w-0">
          <h3 className="font-sans text-sm sm:text-base font-bold text-text-primary m-0 truncate">
            {partnerName}
          </h3>
          <p className="font-sans text-xs text-text-muted m-0 mt-0.5 truncate">
            {skillTitle} • {hoursCount} ساعات
          </p>
        </div>
      </div>

      {/* 2. الوسط: شارة الحالة + شريط التقدم + ملاحظة التسليم */}
      <div className="flex flex-col items-start sm:items-center gap-1.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`font-sans text-[11px] font-bold px-2.5 py-1 rounded-lg leading-tight text-center ${
              isWaitingConfirm
                ? "bg-golden-yellow/25 text-amber-800"
                : "bg-sky-100 text-primary-blue"
            }`}
          >
            {isWaitingConfirm ? "بانتظار تأكيدك" : "قيد التنفيذ"}
          </span>

          {/* الشرطات الأربع */}
          <div className="flex items-center gap-1" aria-hidden="true">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                className={`w-3.5 h-1 rounded-full ${
                  step <= activeSteps ? stepColor : "bg-border-subtle"
                }`}
              />
            ))}
          </div>
        </div>

        <span className="font-sans text-[11px] text-text-muted">
          {agreement.deadlineText ||
            (isWaitingConfirm
              ? "تم التسليم • أكّد الاستلام لتنتقل الساعات"
              : "التنفيذ • جاري العمل على الجلسة")}
        </span>
      </div>

      {/* 3. اليسار: الزر الموحد Button */}
      <div className="shrink-0">
        {isWaitingConfirm ? (
          <Button
            size="sm"
            disabled={isConfirming}
            onClick={() => onConfirm?.(agreement.id)}
            className="w-full sm:w-auto !rounded-xl !bg-primary-blue !text-white hover:opacity-90"
          >
            {isConfirming ? "جاري التأكيد..." : "تأكيد الاستلام"}
          </Button>
        ) : (
          <Button
            to={`/requests?agreement=${agreement.id}`}
            size="sm"
            className="w-full sm:w-auto !rounded-xl border border-primary-blue/40 !bg-surface-elevated !text-primary-blue hover:!bg-primary-blue/5"
          >
            متابعة الاتفاقية
          </Button>
        )}
      </div>
    </article>
  );
}
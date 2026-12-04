import { CheckCircle2, User, Award } from "lucide-react";
import Button from "../../../components/ui/Button";

export default function MembershipPlanCard({
  title,
  subtitle,
  priceLabel,
  pricePeriod,
  features = [],
  isPremium = false,
  isSelected = false,
  isCurrentPlan = false,
  badgeText,
  buttonText,
  onSelect,
  onAction,
  isLoading = false,
}) {
  return (
    <div
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.();
        }
      }}
      className={`relative bg-surface-elevated rounded-[24px] p-6 sm:p-8 flex flex-col justify-between gap-6 transition-all cursor-pointer ${
        isSelected
          ? "border-2 border-primary-blue shadow-md"
          : "border border-border-subtle hover:border-primary-blue/40 shadow-2xs"
      }`}
    >
      {/* الشارة الصفراء العلوية */}
      {badgeText && (
        <span className="absolute -top-3.5 left-6 px-3.5 py-1 rounded-full bg-golden-yellow text-primary-blue font-sans text-[11px] font-extrabold shadow-2xs">
          {badgeText}
        </span>
      )}

      <div className="flex flex-col gap-5">
        {/* العنوان والأيقونة */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-heading text-xl font-extrabold text-primary-blue m-0">
              {title}
            </h3>
            <p className="font-sans text-xs text-text-secondary m-0 mt-1">
              {subtitle}
            </p>
          </div>

          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
              isSelected || isPremium
                ? "bg-sky-100 text-primary-blue"
                : "bg-surface text-text-muted"
            }`}
          >
            {isPremium ? <Award className="w-5 h-5" /> : <User className="w-5 h-5" />}
          </div>
        </div>

        {/* السعر القادم من الباك إند */}
        <div className="flex items-baseline gap-1.5 border-b border-border-subtle pb-5">
          <span className="font-heading text-3xl font-extrabold text-primary-blue">
            {priceLabel}
          </span>
          {pricePeriod && (
            <span className="font-sans text-xs text-text-muted">{pricePeriod}</span>
          )}
        </div>

        {/* قائمة المميزات */}
        <ul className="flex flex-col gap-3 m-0 p-0 list-none">
          {features.map((feat, idx) => (
            <li
              key={idx}
              className="flex items-center gap-2.5 font-sans text-xs sm:text-sm text-text-secondary"
            >
              <CheckCircle2 className="w-4 h-4 text-primary-blue shrink-0" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* الزر التفاعلي: يصبح أزرق عند تحديد الكرت */}
      <div className="pt-2" onClick={(e) => e.stopPropagation()}>
        <Button
          type="button"
          size="md"
          disabled={isLoading}
          onClick={() => {
            onSelect?.();
            onAction?.();
          }}
          className={`w-full !rounded-xl transition-all ${
            isSelected
              ? "!bg-primary-blue !text-white hover:opacity-90"
              : "border border-border-strong !bg-surface-elevated !text-primary-blue hover:!bg-surface"
          }`}
        >
          {isLoading ? "جاري المعالجة..." : buttonText}
        </Button>
      </div>
    </div>
  );
}
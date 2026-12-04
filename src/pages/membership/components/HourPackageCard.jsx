import { Hourglass, Zap, Rocket } from "lucide-react";
import Button from "../../../components/ui/Button";

const PACKAGE_ICONS = [Hourglass, Zap, Rocket];

export default function HourPackageCard({
  pkg,
  index = 0,
  isSelected = false,
  onSelect,
  onOpenModal,
}) {
  const IconComponent = PACKAGE_ICONS[index % PACKAGE_ICONS.length];

  return (
    <div
      onClick={() => onSelect?.(pkg.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.(pkg.id);
        }
      }}
      className={`relative bg-surface-elevated rounded-[24px] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all cursor-pointer ${
        isSelected
          ? "border-2 border-primary-blue shadow-md"
          : "border border-border-subtle hover:border-primary-blue/40 shadow-2xs"
      }`}
    >
      {pkg.isPopular && (
        <span className="absolute -top-3.5 left-6 px-3.5 py-1 rounded-full bg-golden-yellow text-primary-blue font-sans text-[11px] font-extrabold shadow-2xs">
          الأوفر سعراً
        </span>
      )}

      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-heading text-base sm:text-lg font-extrabold text-primary-blue m-0">
              {pkg.name}
            </h3>
            <span
              dir="ltr"
              className="block font-heading text-xl font-extrabold text-secondary-blue mt-1 text-right"
            >
              {String(pkg.hours).padStart(2, "0")}:00 {pkg.hours === 1 ? "ساعة" : "ساعات"}
            </span>
          </div>

          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
              isSelected
                ? "bg-primary-blue text-white"
                : "bg-sky-100 text-primary-blue"
            }`}
          >
            <IconComponent className="w-5 h-5" />
          </div>
        </div>

        <div className="border-t border-border-subtle pt-4 flex items-baseline gap-1">
          <span className="font-heading text-2xl sm:text-3xl font-extrabold text-primary-blue">
            {pkg.price}
          </span>
          <span className="font-sans text-xs text-text-muted">
            {pkg.currency}
          </span>
        </div>
      </div>

      <div onClick={(e) => e.stopPropagation()}>
        <Button
          type="button"
          size="md"
          onClick={() => {
            onSelect?.(pkg.id);
            onOpenModal?.(pkg);
          }}
          className={`w-full !rounded-xl transition-all ${
            isSelected
              ? "!bg-primary-blue !text-white hover:opacity-95"
              : "border border-border-strong !bg-surface-elevated !text-primary-blue hover:!bg-surface"
          }`}
        >
          شراء الباقة
        </Button>
      </div>
    </div>
  );
}
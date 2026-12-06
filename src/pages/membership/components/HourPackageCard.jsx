import { motion } from "framer-motion";
import { Hourglass, Zap, Rocket } from "lucide-react";
import Button from "../../../components/ui/Button";

const PACKAGE_ICONS = [Hourglass, Zap, Rocket];

const ICON_ANIMATIONS = [
  { rotate: [0, 180, 180, 0] },
  { scale: [1, 1.25, 0.95, 1.15, 1] },
  { y: [0, -5, 0], x: [0, 3, 0] },
];

export default function HourPackageCard({
  pkg,
  index = 0,
  isSelected = false,
  onSelect,
  onOpenModal,
}) {
  const IconComponent = PACKAGE_ICONS[index % PACKAGE_ICONS.length];
  const iconHoverAnim = ICON_ANIMATIONS[index % ICON_ANIMATIONS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover="hover"
      whileTap={{ scale: 0.99 }}
      variants={{
        hover: {
          y: -8,
          scale: 1.02,
          transition: { type: "spring", stiffness: 320, damping: 22 },
        },
      }}
      onClick={() => onSelect?.(pkg.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.(pkg.id);
        }
      }}
      className={`relative bg-surface-elevated rounded-[24px] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-shadow cursor-pointer ${
        isSelected
          ? "border-2 border-primary-blue shadow-md"
          : "border border-border-subtle hover:border-primary-blue/40 shadow-2xs hover:shadow-[0_14px_32px_-8px_rgba(11,45,122,0.14)]"
      }`}
    >
      {pkg.isPopular && (
        <motion.span
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-3.5 left-6 px-3.5 py-1 rounded-full bg-golden-yellow text-primary-blue font-sans text-[11px] font-extrabold shadow-2xs"
        >
          الأوفر سعراً
        </motion.span>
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

          <motion.div
            variants={{
              hover: {
                ...iconHoverAnim,
                transition: { duration: 0.55, ease: "easeInOut" },
              },
            }}
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
              isSelected
                ? "bg-primary-blue text-white"
                : "bg-sky-100 text-primary-blue"
            }`}
          >
            <IconComponent className="w-5 h-5" />
          </motion.div>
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

      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={(e) => e.stopPropagation()}
      >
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
      </motion.div>
    </motion.div>
  );
}
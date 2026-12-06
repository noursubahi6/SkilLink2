import { motion } from "framer-motion";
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
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: isPremium ? 0.14 : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover="hover"
      whileTap={{ scale: 0.99 }}
      variants={{
        hover: {
          y: -8,
          scale: 1.015,
          transition: { type: "spring", stiffness: 320, damping: 24 },
        },
      }}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.();
        }
      }}
      className={`relative bg-surface-elevated rounded-[24px] p-6 sm:p-8 flex flex-col justify-between gap-6 transition-shadow cursor-pointer ${
        isSelected
          ? "border-2 border-primary-blue shadow-md"
          : "border border-border-subtle hover:border-primary-blue/40 shadow-2xs hover:shadow-[0_14px_32px_-8px_rgba(11,45,122,0.14)]"
      }`}
    >
      {badgeText && (
        <motion.span
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-3.5 left-6 px-3.5 py-1 rounded-full bg-golden-yellow text-primary-blue font-sans text-[11px] font-extrabold shadow-2xs"
        >
          {badgeText}
        </motion.span>
      )}

      <div className="flex flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-heading text-xl font-extrabold text-primary-blue m-0">{title}</h3>
            <p className="font-sans text-xs text-text-secondary m-0 mt-1">{subtitle}</p>
          </div>

          <motion.div
            variants={{
              hover: isPremium
                ? {
                    rotate: [0, -10, 10, 0],
                    scale: 1.15,
                    transition: { duration: 0.5, ease: "easeInOut" },
                  }
                : {
                    scale: 1.12,
                    y: -2,
                    transition: { duration: 0.3, ease: "easeOut" },
                  },
            }}
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
              isSelected || isPremium ? "bg-sky-100 text-primary-blue" : "bg-surface text-text-muted"
            }`}
          >
            {isPremium ? <Award className="w-5 h-5" /> : <User className="w-5 h-5" />}
          </motion.div>
        </div>

        <div className="flex items-baseline gap-1.5 border-b border-border-subtle pb-5">
          <span className="font-heading text-3xl font-extrabold text-primary-blue">{priceLabel}</span>
          {pricePeriod && <span className="font-sans text-xs text-text-muted">{pricePeriod}</span>}
        </div>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.08,
                delayChildren: isPremium ? 0.22 : 0.1,
              },
            },
          }}
          className="flex flex-col gap-3 m-0 p-0 list-none"
        >
          {features.map((feat, idx) => (
            <motion.li
              key={idx}
              variants={{
                hidden: { opacity: 0, x: 10 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="flex items-center gap-2.5 font-sans text-xs sm:text-sm text-text-secondary"
            >
              <CheckCircle2 className="w-4 h-4 text-primary-blue shrink-0" />
              <span>{feat}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className="pt-2"
        onClick={(e) => e.stopPropagation()}
      >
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
      </motion.div>
    </motion.div>
  );
}

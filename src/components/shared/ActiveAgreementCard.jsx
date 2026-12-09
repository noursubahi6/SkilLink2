import { motion } from "framer-motion";
import Button from "../ui/Button";
import { resolveAvatarUrl } from "../../api/user/userHelpers";

const AVATAR_STYLES = [
  "bg-primary-blue text-white",
  "bg-secondary-blue/30 text-primary-blue",
  "bg-golden-yellow/35 text-primary-blue",
];

export default function ActiveAgreementCard({ agreement, onConfirm, isConfirming = false, index = 0 }) {
  const partnerName =
    agreement.partner?.name ||
    agreement.provider?.name ||
    agreement.requester?.name ||
    agreement.user?.name ||
    agreement.name ||
    "شريك التبادل";

  const rawAvatarUrl =
    agreement.partner?.avatarUrl ||
    agreement.partner?.avatar ||
    agreement.provider?.avatarUrl ||
    agreement.provider?.avatar ||
    agreement.requester?.avatarUrl ||
    agreement.requester?.avatar ||
    agreement.user?.avatarUrl ||
    agreement.user?.avatar ||
    agreement.avatarUrl ||
    agreement.avatar;

  const fullAvatarUrl = resolveAvatarUrl(rawAvatarUrl);
  const initial = partnerName.trim().charAt(0) || "ش";
  const avatarColorClass = AVATAR_STYLES[index % AVATAR_STYLES.length];

  const skillTitle =
    agreement.skill?.title || agreement.skill?.description || agreement.skillTitle || "جلسة تبادل مهارة";
  const hoursCount = agreement.hours || 2;
  const isWaitingConfirm = agreement.status === "DELIVERED";

  const activeSteps = isWaitingConfirm ? 3 : 2;
  const stepColor = isWaitingConfirm ? "bg-golden-yellow" : "bg-primary-blue";

  return (
    <motion.article
      dir="rtl"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      whileHover="hover"
      variants={{
        hover: {
          y: -4,
          transition: { type: "spring", stiffness: 300, damping: 24 },
        },
      }}
      className="bg-surface-elevated border border-border-subtle rounded-[18px] p-4 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <motion.div
          variants={{
            hover: {
              scale: 1.07,
              rotate: [0, -3, 3, 0],
              transition: { duration: 0.4, ease: "easeInOut" },
            },
          }}
          className={`relative w-12 h-12 rounded-full overflow-hidden font-sans font-bold text-sm flex items-center justify-center border border-border-subtle shrink-0 ${avatarColorClass}`}
        >
          <span>{initial}</span>
          {fullAvatarUrl && (
            <img
              src={fullAvatarUrl}
              alt={partnerName}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
        </motion.div>

        <div className="min-w-0">
          <h3 className="font-sans text-sm sm:text-base font-bold text-text-primary m-0 truncate">{partnerName}</h3>
          <p className="font-sans text-xs text-text-muted m-0 mt-0.5 truncate">
            {skillTitle} • {hoursCount} ساعات
          </p>
        </div>
      </div>

      <div className="flex flex-col items-start sm:items-center gap-1.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`font-sans text-[11px] font-bold px-2.5 py-1 rounded-lg leading-tight text-center ${
              isWaitingConfirm ? "bg-golden-yellow/25 text-amber-800" : "bg-sky-100 text-primary-blue"
            }`}
          >
            {isWaitingConfirm ? "بانتظار تأكيدك" : "قيد التنفيذ"}
          </span>

          <div className="flex items-center gap-1" aria-hidden="true">
            {[1, 2, 3, 4].map((step) => (
              <motion.span
                key={step}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: 0.15 + step * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`w-3.5 h-1 rounded-full origin-right ${
                  step <= activeSteps ? stepColor : "bg-border-subtle"
                }`}
              />
            ))}
          </div>
        </div>

        <span className="font-sans text-[11px] text-text-muted">
          {agreement.deadlineText ||
            (isWaitingConfirm ? "تم التسليم • أكّد الاستلام لتنتقل الساعات" : "التنفيذ • جاري العمل على الجلسة")}
        </span>
      </div>

      <div className="shrink-0">
        {isWaitingConfirm ? (
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
            <Button
              size="sm"
              disabled={isConfirming}
              onClick={() => onConfirm?.(agreement.id)}
              className="w-full sm:w-auto !rounded-xl !bg-primary-blue !text-white hover:opacity-90"
            >
              {isConfirming ? "جاري التأكيد..." : "تأكيد الاستلام"}
            </Button>
          </motion.div>
        ) : (
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
            <Button
              to={`/requests?agreement=${agreement.id}`}
              size="sm"
              className="w-full sm:w-auto !rounded-xl border border-primary-blue/40 !bg-surface-elevated !text-primary-blue hover:!bg-primary-blue/5"
            >
              متابعة الاتفاقية
            </Button>
          </motion.div>
        )}
      </div>
    </motion.article>
  );
}
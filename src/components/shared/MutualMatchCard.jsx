import { motion } from "framer-motion";
import { Star, ArrowLeftRight, ArrowUpDown } from "lucide-react";
import Button from "../ui/Button";
import { resolveAvatarUrl } from "../../api/user/profileApi";

const AVATAR_STYLES = [
  "bg-golden-yellow text-white",
  "bg-primary-blue text-white",
  "bg-secondary-blue text-primary-blue",
];

export default function MutualMatchCard({ member, index = 0, onRequestSwap }) {
  if (!member) return null;

  const user = member.user || member;
  const targetUserId = user?.id || member.userId || member.partnerId || member.matchedUserId || member.id;

  const name = user.name || "عضو مهارة";
  const initial = name.trim().charAt(0) || "ع";
  const fullAvatarUrl = resolveAvatarUrl(user.avatarUrl || user.avatar || member.avatarUrl || member.avatar);
  const rating = Number(user.ratingAverage ?? member.ratingAverage ?? 0).toFixed(1);
  const reviewsCount = user.ratingCount ?? member.ratingCount ?? 0;

  const userSkills = Array.isArray(user.skills) ? user.skills : Array.isArray(member.skills) ? member.skills : [];

  const offerObj =
    member.offeredSkill ||
    member.offerSkill ||
    (Array.isArray(member.offeredSkills) ? member.offeredSkills[0] : null) ||
    (Array.isArray(user.offeredSkills) ? user.offeredSkills[0] : null) ||
    userSkills.find((s) => s.kind === "OFFER");

  const wantObj =
    member.wantedSkill ||
    member.wantSkill ||
    (Array.isArray(member.wantedSkills) ? member.wantedSkills[0] : null) ||
    (Array.isArray(user.wantedSkills) ? user.wantedSkills[0] : null) ||
    userSkills.find((s) => s.kind === "WANT");

  const offeredSkill =
    offerObj?.description ||
    offerObj?.title ||
    offerObj?.name ||
    offerObj?.category?.name ||
    member.offers ||
    "غير محدد";

  const wantedSkill =
    wantObj?.description || wantObj?.title || wantObj?.name || wantObj?.category?.name || member.wants || "غير محدد";

  const avatarColorClass = AVATAR_STYLES[index % AVATAR_STYLES.length];

  const normalizedPartnerMember = {
    ...member,
    user: {
      ...user,
      id: targetUserId,
      name,
      avatarUrl: fullAvatarUrl,
    },
  };

  return (
    <motion.article
      dir="rtl"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover="hover"
      variants={{
        hover: {
          y: -4,
          transition: { type: "spring", stiffness: 280, damping: 24 },
        },
      }}
      className="bg-surface-elevated border border-border-subtle rounded-2xl p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-[0_2px_4px_rgba(0,0,0,0.03)]"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <motion.div
          variants={{
            hover: {
              scale: 1.06,
              rotate: [0, -3, 3, 0],
              transition: { duration: 0.4, ease: "easeInOut" },
            },
          }}
          className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden font-sans font-bold text-sm sm:text-base flex items-center justify-center border border-border-subtle shrink-0 ${avatarColorClass}`}
        >
          <span>{initial}</span>
          {fullAvatarUrl && (
            <img
              src={fullAvatarUrl}
              alt={name}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
        </motion.div>

        <div className="min-w-0">
          <h3 className="font-sans text-sm sm:text-base font-bold text-primary-blue m-0 truncate">{name}</h3>

          <div className="flex items-center gap-1.5 font-sans text-xs text-text-muted mt-1">
            <Star className="w-3.5 h-3.5 fill-golden-yellow text-golden-yellow shrink-0" />
            <span className="font-bold text-text-primary">{rating}</span>
            <span>({reviewsCount} تقييماً)</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-end justify-center gap-2 sm:gap-3 w-full lg:w-auto">
        <div className="flex flex-col items-center gap-1.5">
          <span className="font-sans text-[10px] text-text-muted leading-none">يقدم لك</span>
          <span className="w-full sm:w-auto min-h-[34px] px-4 py-1.5 rounded-full bg-primary-blue text-white font-sans text-xs font-bold inline-flex items-center justify-center text-center leading-snug">
            {offeredSkill}
          </span>
        </div>

        <motion.div
          variants={{
            hover: {
              rotate: 180,
              scale: 1.08,
              transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="self-center w-8 h-8 sm:w-[34px] sm:h-[34px] rounded-full bg-golden-yellow text-white flex items-center justify-center shrink-0"
        >
          <ArrowUpDown className="w-4 h-4 text-white sm:hidden" />
          <ArrowLeftRight className="w-4 h-4 text-white hidden sm:block" />
        </motion.div>

        <div className="flex flex-col items-center gap-1.5">
          <span className="font-sans text-[10px] text-text-muted leading-none">تقدمه أنت</span>
          <span className="w-full sm:w-auto min-h-[34px] px-4 py-1.5 rounded-full bg-[#D3ECFF] dark:bg-secondary-blue/25 border border-[#A7D8FF] dark:border-secondary-blue/40 text-primary-blue font-sans text-xs font-bold inline-flex items-center justify-center text-center leading-snug">
            {wantedSkill}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:flex items-center justify-end gap-2 sm:gap-2.5 shrink-0 pt-1 sm:pt-0 border-t sm:border-t-0 border-border-subtle/60">
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
          <Button
            type="button"
            size="sm"
            onClick={() => onRequestSwap?.(normalizedPartnerMember)}
            className="w-full sm:w-auto !rounded-xl !bg-primary-blue !text-white hover:opacity-90 px-4 sm:px-5"
          >
            طلب تبادل
          </Button>
        </motion.div>

        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
          <Button
            to={`/users/${targetUserId}`}
            size="sm"
            className="w-full sm:w-auto !rounded-xl border border-border-subtle !bg-surface-elevated !text-primary-blue hover:!bg-surface px-3 sm:px-4"
          >
            عرض الملف
          </Button>
        </motion.div>
      </div>
    </motion.article>
  );
}

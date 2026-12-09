import { useState } from "react";
import { motion } from "framer-motion";
import Button from "../ui/Button";
import { resolveAvatarUrl } from "../../api/user/userHelpers";

const AVATAR_STYLES = [
  "bg-golden-yellow/35 text-primary-blue",
  "bg-secondary-blue/30 text-primary-blue",
  "bg-primary-blue text-white",
];

export default function SuggestionMemberCard({ member, onRequestSwap, index = 0 }) {
  const [imgError, setImgError] = useState(false);

  const userObj = member.user || member.partner || member.matchedUser || member;
  const targetUserId = userObj?.id || member.userId || member.partnerId || member.matchedUserId || member.id;

  const name = userObj?.name || member.name || "عضو مهارة";
  const rawAvatarUrl = userObj?.avatarUrl || userObj?.avatar || member.avatarUrl || member.avatar;
  const resolvedUrl = resolveAvatarUrl(rawAvatarUrl);
  const fullAvatarUrl = !imgError ? resolvedUrl : null;

  const initial = name.trim().charAt(0) || "ع";
  const avatarColorClass = AVATAR_STYLES[index % AVATAR_STYLES.length];
  const score = Number(member.matchScore ?? member.score ?? member.compatibility) || 90;

  const userSkills = Array.isArray(userObj?.skills) ? userObj.skills : [];
  const offeredSkillObj = userSkills.find((s) => s.kind === "OFFER");
  const wantedSkillObj = userSkills.find((s) => s.kind === "WANT");

  const offersText =
    member.offers ||
    member.offeredSkill?.title ||
    member.offeredSkill?.description ||
    member.offeredCategory?.name ||
    offeredSkillObj?.description ||
    offeredSkillObj?.category?.name ||
    "مهارة متنوعة";

  const wantsText =
    member.wants ||
    member.wantedSkill?.title ||
    member.wantedSkill?.description ||
    member.wantedCategory?.name ||
    wantedSkillObj?.description ||
    wantedSkillObj?.category?.name ||
    "مهارة جديدة";

  const normalizedPartnerMember = {
    ...member,
    user: {
      ...userObj,
      id: targetUserId,
      name,
      avatarUrl: resolvedUrl,
    },
  };

  return (
    <motion.article
      dir="rtl"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 280, damping: 22 } }}
      className="relative bg-surface-elevated border border-border-subtle rounded-[16px] p-6 flex flex-col justify-between gap-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)] mt-3.5"
    >
      <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-golden-yellow/35 text-amber-900 dark:text-golden-yellow font-sans text-[11px] font-bold px-3.5 py-1 rounded-full whitespace-nowrap">
        {member.badge || "تطابق من الجهتين"}
      </span>

      <div className="flex flex-col items-center text-center gap-2 pt-1">
        {fullAvatarUrl ? (
          <img
            src={fullAvatarUrl}
            alt={name}
            onError={() => setImgError(true)}
            className="w-16 h-16 rounded-full object-cover border border-border-subtle"
          />
        ) : (
          <div
            className={`w-16 h-16 rounded-full font-heading text-xl font-bold flex items-center justify-center ${avatarColorClass}`}
          >
            {initial}
          </div>
        )}

        <h3 className="font-heading text-lg font-extrabold text-text-primary m-0 mt-1">{name}</h3>

        <div className="flex flex-col gap-2 w-full mt-1">
          <div className="pt-0.5">
            <span className="block font-sans text-[11px] text-text-muted">يقدم</span>
            <p className="font-sans text-xs sm:text-sm font-bold text-text-primary m-0 mt-0.5">{offersText}</p>
          </div>

          <div className="pt-0.5">
            <span className="block font-sans text-[11px] text-text-muted">يريد تعلم</span>
            <p className="font-sans text-xs sm:text-sm font-bold text-text-primary m-0 mt-0.5">{wantsText}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-1">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs font-sans">
            <span className="text-text-muted font-medium">التوافق</span>
            <strong className="text-text-primary">{score}%</strong>
          </div>
          <div className="w-full h-1.5 rounded-full bg-border-subtle overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${score}%` }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-primary-blue"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
            <Button
              type="button"
              onClick={() => onRequestSwap && onRequestSwap(normalizedPartnerMember)}
              size="sm"
              className="w-full h-[38px] !rounded-full !bg-primary-blue !text-white hover:opacity-90"
            >
              اطلب تبادلاً
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
            <Button
              to={`/users/${targetUserId}`}
              size="sm"
              className="w-full h-[38px] !rounded-full border border-border-subtle !bg-surface-elevated !text-text-primary hover:!bg-surface"
            >
              عرض الملف
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

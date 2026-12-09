import { motion } from "framer-motion";
import { Star, ShieldCheck } from "lucide-react";
import Button from "../ui/Button";
import { resolveAvatarUrl } from "../../api/user/userHelpers";

export default function FeaturedMemberCard({ member }) {
  if (!member) return null;

  const user = member.user || member;
  const name = user.name || "عضو مميز";
  const initial = name.trim().charAt(0) || "ع";
  const fullAvatarUrl = resolveAvatarUrl
  (user.avatarUrl || user.avatar || member.avatarUrl || member.avatar);
  const rating = Number(user.ratingAverage ?? member.ratingAverage ?? 0).toFixed(1);
  const reviewsCount = user.ratingCount ?? member.ratingCount ?? 0;

  const userSkills = Array.isArray(user.skills) ? user.skills : Array.isArray(member.skills) ? member.skills : [];

  const offeredList = userSkills.filter((s) => s.kind === "OFFER");
  const primaryOffer =
    member.offeredSkill ||
    member.offerSkill ||
    (Array.isArray(member.offeredSkills) ? member.offeredSkills[0] : null) ||
    offeredList[0];

  const skillTags =
    offeredList.length > 0
      ? offeredList
          .slice(0, 2)
          .map((s) => s.description || s.title || s.name || s.category?.name)
          .filter(Boolean)
      : [
          primaryOffer?.description ||
            primaryOffer?.title ||
            primaryOffer?.name ||
            primaryOffer?.category?.name ||
            member.offers ||
            "غير محدد",
        ];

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
          y: -6,
          transition: { type: "spring", stiffness: 280, damping: 22 },
        },
      }}
      className="bg-surface-elevated border border-border-subtle rounded-[20px] p-5 flex flex-col justify-between gap-4 shadow-2xs h-full"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="px-2.5 py-0.5 rounded-full bg-golden-yellow/25 text-amber-900 dark:text-golden-yellow font-sans text-[10px] font-bold">
          عضو مميز
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-100 text-primary-blue font-sans text-[10px] font-bold">
          <ShieldCheck className="w-3 h-3" />
          <span>موثوق</span>
        </span>
      </div>

      <div className="flex flex-col items-center text-center gap-2">
        <motion.div
          variants={{
            hover: {
              scale: 1.07,
              rotate: [0, -3, 3, 0],
              transition: { duration: 0.4, ease: "easeInOut" },
            },
          }}
          className="relative w-16 h-16 rounded-full overflow-hidden bg-primary-blue text-white font-heading text-xl font-bold flex items-center justify-center border border-border-subtle shrink-0"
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

        <h3 className="font-heading text-base font-bold text-primary-blue m-0 mt-1">{name}</h3>

        <div className="flex items-center gap-1 font-sans text-xs text-text-muted">
          <Star className="w-3.5 h-3.5 fill-golden-yellow text-golden-yellow" />
          <strong className="text-text-primary">{rating}</strong>
          <span>({reviewsCount} تقييماً)</span>
        </div>

        <div className="w-full pt-2 flex flex-col items-center gap-1.5">
          <span className="block font-sans text-[10px] text-text-muted">يقدم</span>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {skillTags.map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-lg bg-surface border border-border-subtle font-sans text-xs font-bold text-primary-blue"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-border-subtle/70">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
          <Button
            to={`/users/${user.id}`}
            size="sm"
            className="w-full !rounded-xl border border-primary-blue/40 !bg-surface-elevated !text-primary-blue hover:!bg-primary-blue/5"
          >
            عرض الملف الشخصي
          </Button>
        </motion.div>
      </div>
    </motion.article>
  );
}

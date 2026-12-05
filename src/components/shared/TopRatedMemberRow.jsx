import { Star } from "lucide-react";
import Button from "../ui/Button";

const AVATAR_STYLES = ["bg-primary-blue text-white", "bg-golden-yellow text-white", "bg-secondary-blue text-white"];

export default function TopRatedMemberRow({ member, rank }) {
  if (!member) return null;

  const user = member.user || member;
  const name = user.name || "عضو مهارة";
  const initial = name.trim().charAt(0) || "ع";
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

  const avatarColorClass = AVATAR_STYLES[(rank - 1) % AVATAR_STYLES.length];

  return (
    <article
      dir="rtl"
      className="bg-surface-elevated border border-border-subtle/80 rounded-[16px] px-5 sm:px-7 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xs hover:border-primary-blue/30 transition-colors"
    >
      <div className="flex items-center gap-3.5 min-w-[210px]">
        <span className="font-sans text-sm font-bold text-text-muted/60 w-6 text-center shrink-0">
          {String(rank).padStart(2, "0")}
        </span>

        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={name}
            className="w-10 h-10 rounded-full object-cover border border-border-subtle shrink-0"
          />
        ) : (
          <div
            className={`w-10 h-10 rounded-full font-sans font-bold text-sm flex items-center justify-center shrink-0 ${avatarColorClass}`}
          >
            {initial}
          </div>
        )}

        <h3 className="font-sans text-sm sm:text-[15px] font-bold text-primary-blue m-0 truncate">{name}</h3>
      </div>

      <div className="flex flex-wrap items-center justify-start md:justify-center gap-2 min-w-[180px]">
        {skillTags.map((tag, i) => (
          <span
            key={i}
            className="px-3.5 py-1 rounded-lg bg-surface-elevated border border-border-subtle font-sans text-xs font-medium text-text-secondary whitespace-nowrap"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-1.5 font-sans text-xs text-text-muted shrink-0">
        <Star className="w-3.5 h-3.5 fill-golden-yellow text-golden-yellow shrink-0" />
        <strong className="text-text-primary font-bold">{rating}</strong>
        <span>({reviewsCount} تقييماً)</span>
      </div>

      <div className="shrink-0">
        <Button
          to={`/users/${user.id}`}
          size="sm"
          className="!rounded-lg border border-border-subtle !bg-surface-elevated !text-primary-blue hover:!bg-surface px-5 font-sans text-xs font-bold"
        >
          عرض الملف
        </Button>
      </div>
    </article>
  );
}

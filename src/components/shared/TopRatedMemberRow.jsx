import { Star, Award, Clock } from "lucide-react";
import Button from "../ui/Button";

export default function TopRatedMemberRow({ member, rank, onRequestSwap }) {
  const user = member.user || member;
  const name = user.name || "عضو مميز";
  const initial = name.trim().charAt(0) || "ع";
  const rating = Number(user.ratingAverage ?? member.ratingAverage ?? 0).toFixed(1);
  const reviewsCount = user.ratingCount ?? member.ratingCount ?? 0;
  const availableHours = user.hoursAvailable ?? member.hoursAvailable ?? 0;

  const userSkills = Array.isArray(user.skills)
    ? user.skills
    : Array.isArray(member.skills)
    ? member.skills
    : [];

  const offerObj =
    member.offeredSkill ||
    member.offerSkill ||
    (Array.isArray(member.offeredSkills) ? member.offeredSkills[0] : null) ||
    (Array.isArray(user.offeredSkills) ? user.offeredSkills[0] : null) ||
    userSkills.find((s) => s.kind === "OFFER");

  const offeredSkill =
    offerObj?.description ||
    offerObj?.title ||
    offerObj?.name ||
    offerObj?.category?.name ||
    member.offers ||
    "غير محدد";

  return (
    <article
      dir="rtl"
      className="bg-surface-elevated border border-border-subtle rounded-[18px] p-4 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <span className="w-7 h-7 rounded-full bg-golden-yellow/25 text-primary-blue font-sans text-xs font-extrabold flex items-center justify-center shrink-0">
          #{rank}
        </span>

        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={name}
            className="w-11 h-11 rounded-full object-cover border border-border-subtle shrink-0"
          />
        ) : (
          <div className="w-11 h-11 rounded-full bg-primary-blue text-white font-sans font-bold text-sm flex items-center justify-center shrink-0">
            {initial}
          </div>
        )}

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-sans text-sm sm:text-base font-bold text-primary-blue m-0 truncate">
              {name}
            </h3>
            <Award className="w-4 h-4 text-golden-yellow shrink-0" />
          </div>
          <p className="font-sans text-xs text-text-secondary m-0 mt-0.5 truncate">
            يقدم: <strong className="text-primary-blue">{offeredSkill}</strong>
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 shrink-0">
        <div className="flex items-center gap-3 font-sans text-xs">
          <span className="inline-flex items-center gap-1 text-text-muted">
            <Star className="w-3.5 h-3.5 fill-golden-yellow text-golden-yellow" />
            <strong className="text-text-primary">{rating}</strong>
            <span>({reviewsCount})</span>
          </span>

          <span className="inline-flex items-center gap-1 text-text-muted">
            <Clock className="w-3.5 h-3.5 text-primary-blue" />
            <span>متاح {availableHours} ساعات</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={() => onRequestSwap?.(member)}
            className="!rounded-xl !bg-primary-blue !text-white hover:opacity-90"
          >
            طلب تبادل
          </Button>

          <Button
            to={`/users/${user.id}`}
            size="sm"
            className="!rounded-xl border border-border-strong !bg-surface-elevated !text-primary-blue hover:!bg-surface"
          >
            عرض الملف الشخصي
          </Button>
        </div>
      </div>
    </article>
  );
}
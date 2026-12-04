import { Star, ArrowLeftRight, Clock } from "lucide-react";
import Button from "../ui/Button";

export default function MutualMatchCard({ member, onRequestSwap }) {
  const user = member.user || member;
  const name = user.name || "عضو مهارة";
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
    wantObj?.description ||
    wantObj?.title ||
    wantObj?.name ||
    wantObj?.category?.name ||
    member.wants ||
    "غير محدد";

  return (
    <article
      dir="rtl"
      className="bg-surface-elevated border border-border-subtle rounded-[18px] p-4 sm:px-6 sm:py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-2xs"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={name}
            className="w-12 h-12 rounded-full object-cover shrink-0 border border-border-subtle"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-primary-blue text-white font-sans font-bold text-sm flex items-center justify-center shrink-0">
            {initial}
          </div>
        )}

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-sans text-sm sm:text-base font-bold text-primary-blue m-0 truncate">
              {name}
            </h3>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-golden-yellow/25 text-amber-900 font-sans text-[10px] font-bold">
              تطابق من الجهتين
            </span>
          </div>

          <div className="flex items-center gap-1.5 font-sans text-xs text-text-muted mt-1">
            <Star className="w-3.5 h-3.5 fill-golden-yellow text-golden-yellow" />
            <span className="font-bold text-text-primary">{rating}</span>
            <span>({reviewsCount} تقييم)</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 bg-surface/70 border border-border-subtle/70 rounded-xl px-4 py-2.5">
        <div className="text-center">
          <span className="block font-sans text-[10px] text-text-muted">يقدم</span>
          <span className="font-sans text-xs font-bold text-primary-blue">
            {offeredSkill}
          </span>
        </div>

        <ArrowLeftRight className="w-4 h-4 text-golden-yellow shrink-0" />

        <div className="text-center">
          <span className="block font-sans text-[10px] text-text-muted">يريد</span>
          <span className="font-sans text-xs font-bold text-primary-blue">
            {wantedSkill}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 shrink-0">
        <span className="inline-flex items-center gap-1 font-sans text-xs text-text-muted">
          <Clock className="w-3.5 h-3.5 text-primary-blue" />
          <span>متاح {availableHours} ساعات</span>
        </span>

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
import { Star, ShieldCheck, Clock } from "lucide-react";
import Button from "../ui/Button";

export default function FeaturedMemberCard({ member }) {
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
      className="bg-surface-elevated border border-border-subtle rounded-[20px] p-5 flex flex-col justify-between gap-4 shadow-2xs"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-100 text-primary-blue font-sans text-[10px] font-bold">
          <ShieldCheck className="w-3 h-3" />
          <span>موثوق</span>
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-golden-yellow/25 text-amber-900 font-sans text-[10px] font-bold">
          عضو مميز
        </span>
      </div>

      <div className="flex flex-col items-center text-center gap-2">
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={name}
            className="w-16 h-16 rounded-full object-cover border border-border-subtle"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-sky-100 text-primary-blue font-heading text-xl font-bold flex items-center justify-center">
            {initial}
          </div>
        )}

        <h3 className="font-heading text-base font-bold text-primary-blue m-0 mt-1">
          {name}
        </h3>

        <div className="flex items-center gap-1 font-sans text-xs text-text-muted">
          <Star className="w-3.5 h-3.5 fill-golden-yellow text-golden-yellow" />
          <strong className="text-text-primary">{rating}</strong>
          <span>({reviewsCount} تقييم)</span>
        </div>

        <div className="w-full pt-2 flex flex-col gap-2">
          <div>
            <span className="block font-sans text-[10px] text-text-muted">يقدم</span>
            <p className="font-sans text-xs font-bold text-text-primary m-0 mt-0.5">
              {offeredSkill}
            </p>
          </div>
          <div>
            <span className="block font-sans text-[10px] text-text-muted">يريد</span>
            <p className="font-sans text-xs font-bold text-text-primary m-0 mt-0.5">
              {wantedSkill}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2.5 pt-2 border-t border-border-subtle/70">
        <div className="flex items-center justify-center gap-1 font-sans text-[11px] text-text-muted">
          <Clock className="w-3.5 h-3.5 text-primary-blue" />
          <span>متاح {availableHours} ساعات أسبوعياً</span>
        </div>

        <Button
          to={`/users/${user.id}`}
          size="sm"
          className="w-full !rounded-xl border border-primary-blue/40 !bg-surface-elevated !text-primary-blue hover:!bg-primary-blue/5"
        >
          عرض الملف الشخصي
        </Button>
      </div>
    </article>
  );
}
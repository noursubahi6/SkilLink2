import { Star, ArrowLeftRight } from "lucide-react";
import Button from "../ui/Button";

const AVATAR_STYLES = [
  "bg-golden-yellow text-white",
  "bg-primary-blue text-white",
  "bg-secondary-blue text-primary-blue",
];

export default function MutualMatchCard({ member, index = 0, onRequestSwap }) {
  if (!member) return null;

  const user = member.user || member;
  const name = user.name || "عضو مهارة";
  const initial = name.trim().charAt(0) || "ع";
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

  return (
    <article
      dir="rtl"
      className="bg-surface-elevated border border-[#DCE1EE]/60 rounded-[16px] p-[24px] flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-[0_2px_4px_rgba(0,0,0,0.03)]"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={name}
            className="w-12 h-12 rounded-full object-cover shrink-0 border border-[#DCE1EE]/60"
          />
        ) : (
          <div
            className={`w-12 h-12 rounded-full font-sans font-bold text-base flex items-center justify-center shrink-0 ${avatarColorClass}`}
          >
            {initial}
          </div>
        )}

        <div className="min-w-0">
          <h3 className="font-sans text-sm sm:text-base font-bold text-primary-blue m-0 truncate">{name}</h3>

          <div className="flex items-center gap-1.5 font-sans text-xs text-text-muted mt-1">
            <Star className="w-3.5 h-3.5 fill-golden-yellow text-golden-yellow" />
            <span className="font-bold text-text-primary">{rating}</span>
            <span>({reviewsCount} تقييماً)</span>
          </div>
        </div>
      </div>

      <div className="flex items-end justify-center gap-3">
        <div className="flex flex-col items-center gap-1.5">
          <span className="font-sans text-[10px] text-text-muted leading-none">يقدم لك</span>
          <span className="h-[34px] px-4 py-1.5 rounded-full bg-primary-blue text-white font-sans text-xs font-bold inline-flex items-center justify-center whitespace-nowrap">
            {offeredSkill}
          </span>
        </div>

        <div className="w-[34px] h-[34px] rounded-full bg-golden-yellow text-white flex items-center justify-center shrink-0">
          <ArrowLeftRight className="w-4 h-4 text-white" />
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <span className="font-sans text-[10px] text-text-muted leading-none">تقدمه أنت</span>
          <span className="h-[34px] px-4 py-1.5 rounded-full bg-[#EFF5FC] border border-[#DCE1EE] text-primary-blue font-sans text-xs font-bold inline-flex items-center justify-center whitespace-nowrap">
            {wantedSkill}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2.5 shrink-0">
        <Button
          size="sm"
          onClick={() => onRequestSwap?.(member)}
          className="!rounded-xl !bg-primary-blue !text-white hover:opacity-90 px-5"
        >
          طلب تبادل
        </Button>

        <Button
          to={`/users/${user.id}`}
          size="sm"
          className="!rounded-xl border border-[#DCE1EE] !bg-surface-elevated !text-primary-blue hover:!bg-surface px-4"
        >
          عرض الملف الشخصي
        </Button>
      </div>
    </article>
  );
}

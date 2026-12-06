import Button from "../ui/Button";

export default function SuggestionMemberCard({ member, onRequestSwap }) {
  const userObj = member.user || member.partner || member.matchedUser || member;
  const targetUserId =
    userObj?.id || member.userId || member.partnerId || member.matchedUserId || member.id;

  const name = userObj?.name || member.name || "عضو مهارة";
  const avatarUrl =
    userObj?.avatarUrl || userObj?.avatar || member.avatarUrl || member.avatar;
  const initial = name.trim().charAt(0) || "ع";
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
      avatarUrl,
    },
  };

  return (
    <article
      dir="rtl"
      className="relative bg-surface-elevated border border-border-subtle rounded-[20px] pt-7 pb-5 px-5 flex flex-col justify-between gap-4 shadow-2xs mt-3"
    >
      <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-golden-yellow/35 border border-golden-yellow/60 text-amber-900 dark:text-golden-yellow font-sans text-[11px] font-bold px-3.5 py-1 rounded-full whitespace-nowrap">
        {member.badge || "تطابق من الجهتين"}
      </span>

      <div className="flex flex-col items-center text-center gap-2">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={name}
            className="w-16 h-16 rounded-full object-cover border-2 border-surface shadow-xs"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-sky-100 dark:bg-primary-blue/20 text-primary-blue font-heading text-xl font-bold flex items-center justify-center">
            {initial}
          </div>
        )}

        <h3 className="font-heading text-lg font-extrabold text-text-primary m-0 mt-1">
          {name}
        </h3>

        <div className="flex flex-col gap-2 w-full mt-1">
          <div>
            <span className="block font-sans text-[11px] text-text-muted">
              يقدم
            </span>
            <p className="font-sans text-xs sm:text-sm font-bold text-text-primary m-0 mt-0.5">
              {offersText}
            </p>
          </div>

          <div>
            <span className="block font-sans text-[11px] text-text-muted">
              يريد تعلم
            </span>
            <p className="font-sans text-xs sm:text-sm font-bold text-text-primary m-0 mt-0.5">
              {wantsText}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-1">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs font-sans">
            <span className="text-text-muted font-medium">التوافق</span>
            <strong className="text-text-primary">{score}%</strong>
          </div>
          <div
            dir="ltr"
            className="w-full h-1.5 rounded-full bg-border-subtle overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-primary-blue transition-all duration-300"
              style={{ width: `${score}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <Button
            type="button"
            onClick={() => onRequestSwap && onRequestSwap(normalizedPartnerMember)}
            size="sm"
            className="w-full !rounded-xl !bg-primary-blue !text-white hover:opacity-90"
          >
            اطلب تبادلاً
          </Button>

          <Button
            to={`/users/${targetUserId}`}
            size="sm"
            className="w-full !rounded-xl border border-border-strong !bg-surface-elevated !text-text-primary hover:!bg-surface"
          >
            عرض الملف
          </Button>
        </div>
      </div>
    </article>
  );
}
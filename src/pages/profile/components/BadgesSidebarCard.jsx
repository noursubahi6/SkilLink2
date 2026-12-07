import { ShieldCheck, Star, Award } from "lucide-react";

export default function BadgesSidebarCard({
  profile,
  completedSwaps = 0,
  hoursProvided = 0,
  averageRating = 0,
  isPremiumOverride,
}) {
  const displayRating =
    Number(averageRating) > 0
      ? Number(averageRating).toFixed(1)
      : profile?.progress?.providerRatingAverage != null
        ? Number(profile.progress.providerRatingAverage).toFixed(1)
        : "0.0";

  const numericRating = Number(displayRating);

  // التحقق من حالة العضوية المميزة من الباك إند بمختلف الصيغ المحتملة
  const isPremiumMember = Boolean(
    isPremiumOverride ??
    profile?.isPremium ??
    profile?.premium ??
    profile?.membership?.isPremium ??
    profile?.subscription?.isPremium ??
    String(
      profile?.plan || profile?.membershipType || profile?.membership?.plan || profile?.subscription?.plan || "",
    ).toUpperCase() === "PREMIUM",
  );

  // حساب شروط كل شارة ديناميكياً من أرقام العضو الحقيقية
  const isTrustedMember = Boolean(profile?.badges?.trusted) || (completedSwaps >= 5 && numericRating >= 4);
  const trustedCurrent = Math.min(completedSwaps, 5);
  const trustedPercent = Math.round((trustedCurrent / 5) * 100);

  const isCommunityExpert = Boolean(profile?.badges?.expert) || (hoursProvided >= 20 && numericRating >= 4.5);
  const expertCurrent = Math.min(hoursProvided, 20);
  const expertPercent = Math.round((expertCurrent / 20) * 100);

  const badges = [
    {
      id: "trusted-member",
      title: "عضو موثوق",
      requirement: "5 اتفاقيات مكتملة بمتوسط 4 أو أكثر",
      icon: ShieldCheck,
      iconBg: "bg-golden-yellow/20 text-golden-yellow",
      unlocked: isTrustedMember,
      current: trustedCurrent,
      target: 5,
      percent: trustedPercent,
      showProgress: !isTrustedMember,
    },
    {
      id: "community-expert",
      title: "خبير في المجتمع",
      requirement: "20 ساعة تقديم بمتوسط 4.5 أو أكثر",
      icon: Star,
      iconBg: "bg-secondary-blue/20 text-primary-blue",
      unlocked: isCommunityExpert,
      current: expertCurrent,
      target: 20,
      percent: expertPercent,
      showProgress: !isCommunityExpert,
    },
    ...(isPremiumMember
      ? [
          {
            id: "premium-member",
            title: "عضو مميز",
            requirement: "عضوية موثقة بمزايا أولوية الظهور والتبادل",
            icon: Award,
            iconBg: "bg-golden-yellow/20 text-golden-yellow",
            unlocked: true,
            statusLabel: "مفعّلة",
            showProgress: false,
          },
        ]
      : []),
  ];

  return (
    <aside
      dir="rtl"
      className="bg-surface border border-border-subtle rounded-[16px] p-6 flex flex-col gap-6 transition-colors duration-200"
    >
      <h2 className="font-heading text-lg font-bold text-primary-blue m-0">الشارات والإنجازات</h2>

      {/* الإحصائيات الثلاث: التبادلات + ساعة تقديم + التقييم */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <span className="block font-sans text-xl font-extrabold text-primary-blue">{completedSwaps}</span>
          <span className="block font-sans text-[11px] text-text-muted mt-0.5">تبادلات</span>
        </div>

        <div>
          <span className="block font-sans text-xl font-extrabold text-primary-blue">{hoursProvided}</span>
          <span className="block font-sans text-[11px] text-text-muted mt-0.5">ساعة تقديم</span>
        </div>

        <div>
          <span className="block font-sans text-xl font-extrabold text-primary-blue">{displayRating}</span>
          <span className="block font-sans text-[11px] text-text-muted mt-0.5">التقييم</span>
        </div>
      </div>

      {/* بطاقات الشارات */}
      <div className="flex flex-col gap-3">
        {badges.map((badge) => {
          const Icon = badge.icon;

          return (
            <div
              key={badge.id}
              className="bg-surface-elevated border border-border-subtle/80 rounded-xl p-3.5 flex flex-col gap-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${badge.iconBg}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-xs font-bold text-primary-blue m-0">{badge.title}</h3>
                    <p className="font-sans text-[11px] text-text-muted m-0 mt-0.5">{badge.requirement}</p>
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 rounded-full font-sans text-[10px] font-bold shrink-0 ${
                    badge.unlocked ? "bg-success/15 text-success" : "bg-golden-yellow/20 text-primary-blue"
                  }`}
                >
                  {badge.statusLabel || (badge.unlocked ? "مكتملة" : "قيد الإنجاز")}
                </span>
              </div>

              {badge.showProgress && (
                <div className="flex items-center gap-2.5">
                  <div className="flex-1 h-1.5 rounded-full bg-border-subtle overflow-hidden">
                    <div
                      className="h-full rounded-full bg-secondary-blue transition-all duration-300"
                      style={{ width: `${badge.percent}%` }}
                    />
                  </div>
                  <span className="font-sans text-[10px] font-bold text-text-muted shrink-0">
                    {badge.current}/{badge.target}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}

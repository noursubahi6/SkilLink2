export default function StepItem({
  number,
  icon: Icon,
  description,
  badgeText,
  badgeIcon: BadgeIcon,
  theme = "blue", // "blue" | "orange" | "yellow"
}) {
  const themeStyles = {
    blue: {
      iconBox: "text-primary-blue border-primary-blue/15",
      nodeOuter: "bg-primary-blue/15",
      nodeInner: "bg-primary-blue",
      dot: "bg-primary-blue",
      badgeIcon: "text-primary-blue",
    },
    orange: {
      iconBox: "text-accent-orange border-accent-orange/20",
      nodeOuter: "bg-accent-orange/15",
      nodeInner: "bg-accent-orange",
      dot: "bg-accent-orange",
      badgeIcon: "text-accent-orange",
    },
    yellow: {
      iconBox: "text-golden-yellow border-golden-yellow/25",
      nodeOuter: "bg-golden-yellow/20",
      nodeInner: "bg-golden-yellow",
      dot: "bg-golden-yellow",
      badgeIcon: "text-golden-yellow",
    },
  };

  const currentTheme = themeStyles[theme] || themeStyles.blue;

  return (
    <div className="relative z-10 flex flex-col items-center text-center px-2">
      {/* 1. صندوق الأيقونة العلوي */}
      <div
        className={`w-12 h-12 rounded-xl bg-surface-elevated border ${currentTheme.iconBox} shadow-xs flex items-center justify-center mb-4`}
      >
        {Icon && <Icon className="w-5 h-5" />}
      </div>

      {/* 2. العقدة الدائرية الواقعة على الخط الأفقي */}
      <div
        className={`w-5 h-5 rounded-full ${currentTheme.nodeOuter} flex items-center justify-center mb-4`}
      >
        <span className={`w-2.5 h-2.5 rounded-full ${currentTheme.nodeInner}`} />
      </div>

      {/* 3. الرقم الكبير (01 - 02 - 03) مع النقطة الملونة */}
      <div className="relative inline-flex items-start justify-center mb-3">
        <span className="font-heading text-4xl sm:text-5xl font-extrabold text-primary-blue tracking-tight leading-none">
          {number}
        </span>
        <span
          className={`w-2 h-2 rounded-full ${currentTheme.dot} -mr-1 mt-0.5`}
        />
      </div>

      {/* 4. نص شرح الخطوة */}
      <p className="font-sans text-xs sm:text-sm leading-relaxed text-text-secondary max-w-[270px] mb-4">
        {description}
      </p>

      {/* 5. الكبسولة السفلية للخطوة */}
      <div className="inline-flex items-center gap-1.5 bg-surface-elevated border border-border-subtle px-3.5 py-1.5 rounded-full shadow-2xs mt-auto">
        {BadgeIcon && (
          <BadgeIcon className={`w-3.5 h-3.5 shrink-0 ${currentTheme.badgeIcon}`} />
        )}
        <span className="font-sans text-[11px] sm:text-xs font-semibold text-text-primary">
          {badgeText}
        </span>
      </div>
    </div>
  );
}
function SectionHeader({
  badge,
  badgeIcon: BadgeIcon,
  badgeVariant = "text", // "pill" للهيرو | "text" لباقي الأقسام
  title,
  highlightedTitle,
  description,
  align = "center", // "right" | "center"
  size = "section", // "hero" | "section"
  className = "",
  children,
}) {
  const isRight = align === "right";
  const isHero = size === "hero";

  return (
    <div
      className={`w-full flex flex-col ${
        isRight ? "items-start text-right" : "items-center text-center"
      } gap-md ${className}`.trim()}
    >
      {/* الشارة العلوية */}
      {badge && (
        <>
          {badgeVariant === "pill" ? (
            <div className="inline-flex items-center gap-sm bg-surface-elevated border border-border-subtle px-md py-xs rounded-full shadow-xs">
              {BadgeIcon && (
                <BadgeIcon className="w-4 h-4 text-primary-blue shrink-0" />
              )}
              <span className="font-sans text-xs sm:text-sm font-semibold text-text-primary">
                {badge}
              </span>
            </div>
          ) : (
            <span className="inline-flex items-center gap-xs font-sans text-xs sm:text-sm font-bold text-accent-orange">
              {BadgeIcon && <BadgeIcon className="w-4 h-4 shrink-0" />}
              {badge}
            </span>
          )}
        </>
      )}

      {/* العنوان الرئيسي */}
      {isHero ? (
        <h1
          className="w-full font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight m-0"
          style={{ width: "100%", maxWidth: "100%" }}
        >
          {title}
          {highlightedTitle && (
            <span className="block text-golden-yellow mt-xs">
              {highlightedTitle}
            </span>
          )}
        </h1>
      ) : (
        <h2
          className="w-full font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary leading-snug m-0"
          style={{ width: "100%", maxWidth: "100%" }}
        >
          {title}
          {highlightedTitle && (
            <span className="block text-golden-yellow mt-xs">
              {highlightedTitle}
            </span>
          )}
        </h2>
      )}

      {/* الوصف */}
      {description && (
        <p
          className={`w-full font-sans text-base sm:text-[18px] font-normal leading-relaxed tracking-normal text-text-secondary m-0 ${
            isRight ? "max-w-[668px]" : "max-w-3xl"
          }`}
          style={{ width: "100%", maxWidth: isRight ? "668px" : "48rem" }}
        >
          {description}
        </p>
      )}

      {/* منطقة الأزرار */}
      {children && (
        <div
          className={`w-full flex flex-wrap items-center gap-md mt-sm ${
            isRight ? "justify-start" : "justify-center"
          }`}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export default SectionHeader;
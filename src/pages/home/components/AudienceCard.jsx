export default function AudienceCard({
  number,
  icon: Icon,
  title,
  description,
  tags = [],
  className = "",
}) {
  return (
    <article
      className={`bg-surface-elevated p-6 sm:p-8 flex flex-col justify-between gap-6 text-right transition-colors duration-200 hover:-translate-y-1 ${className}`}
    >
      <div className="flex flex-col gap-4">
        {/* الشريط العلوي للكرت: الأيقونة على اليمين والرقم على اليسار */}
        <div className="flex items-center justify-between">
          <div className="w-11 h-11 rounded-xl bg-surface-elevated border border-border-subtle shadow-2xs text-primary-blue flex items-center justify-center shrink-0">
            {Icon && <Icon className="w-5 h-5" />}
          </div>

          <span className="font-sans text-xs font-bold text-golden-yellow tracking-wider">
            {number}
          </span>
        </div>

        {/* عنوان الفئة */}
        <h3 className="font-heading text-lg sm:text-xl font-bold text-text-primary leading-snug m-0">
          {title}
        </h3>

        {/* الوصف */}
        <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-text-secondary m-0">
          {description}
        </p>
      </div>

      {/* الكبسولات السفلية (أمثلة المهارات) */}
      {tags.length > 0 && (
        <div className="flex flex-col items-center gap-2 pt-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center justify-center bg-surface border border-border-subtle text-primary-blue font-sans text-[11px] font-semibold px-3.5 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
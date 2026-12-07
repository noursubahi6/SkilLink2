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
      className={`bg-surface-elevated p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-5 sm:gap-6 text-right transition-all duration-200 hover:-translate-y-1 hover:bg-surface ${className}`}
    >
      <div className="flex flex-col gap-3.5 sm:gap-4">
        <div className="flex items-center justify-between gap-3">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-baby-blue dark:bg-surface border border-border-subtle text-primary-blue flex items-center justify-center shrink-0">
            {Icon && <Icon className="w-5 h-5" />}
          </div>

          <span className="font-sans text-xs sm:text-sm font-extrabold text-golden-yellow tracking-wider shrink-0">
            {number}
          </span>
        </div>

        <h3 className="font-heading text-base sm:text-lg lg:text-xl font-bold text-text-primary leading-snug m-0">
          {title}
        </h3>

        <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-text-secondary m-0">
          {description}
        </p>
      </div>

      {tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center justify-center bg-surface border border-border-subtle text-text-primary font-sans text-[11px] font-semibold px-2.5 sm:px-3 py-1 rounded-full whitespace-nowrap"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
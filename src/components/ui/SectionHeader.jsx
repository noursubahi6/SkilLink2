import React from 'react';

export default function SectionHeader({
  eyebrow,
  title,
  highlightText,
  highlightColor = 'var(--golden-yellow)',
  highlightBlock = false,
  highlightUnderline = false,
  titleColor = 'var(--primary-blue)',
  description,
  align = 'center',
  size = 'md',
  showDivider = false,
  className = '',
}) {
  const isRight = align === 'right';

  const titleSizes = {
    lg: 'text-2xl sm:text-3xl xl:text-[42px] leading-[1.35]',
    md: 'text-xl sm:text-2xl xl:text-[34px] leading-[1.4]',
  };

  return (
    <div
      className={`w-full block ${
        isRight ? 'text-right' : 'text-center'
      } ${className}`}
    >
      {/* الشارة العلوية */}
      {eyebrow && (
        <div className={`mb-3.5 flex ${isRight ? 'justify-start' : 'justify-center'}`}>
          {eyebrow}
        </div>
      )}

      {/* العنوان الرئيسي بخط Firjar (font-heading) */}
      <h2
        style={{ color: titleColor }}
        className={`w-full font-heading font-bold tracking-tight break-normal whitespace-normal ${
          titleSizes[size] || titleSizes.md
        }`}
      >
        {title}
        {highlightText && (
          <span
            style={{ color: highlightColor }}
            className={`font-heading ${highlightBlock ? 'block mt-1.5' : 'inline mr-2'} ${
              highlightUnderline
                ? 'relative inline-block pb-1 after:content-[""] after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[3px] after:bg-golden-yellow after:rounded-full'
                : ''
            }`}
          >
            {highlightText}
          </span>
        )}
      </h2>

      {/* النص الوصفي بخط Cairo (font-sans) */}
      {description && (
        <p
          className={`w-full mt-3.5 font-sans text-sm sm:text-[15px] xl:text-[17px] leading-[1.85] text-text-muted font-normal break-normal whitespace-normal ${
            isRight ? 'max-w-[650px]' : 'max-w-[650px] mx-auto'
          }`}
        >
          {description}
        </p>
      )}

      {/* الفاصل الزخرفي السفلي */}
      {showDivider && (
        <div className="mt-5 flex items-center justify-center gap-2.5">
          <span className="w-10 h-[1.5px] bg-golden-yellow/40 rounded-full" />
          <span className="w-2 h-2 rounded-full bg-golden-yellow" />
          <span className="w-10 h-[1.5px] bg-golden-yellow/40 rounded-full" />
        </div>
      )}
    </div>
  );
}
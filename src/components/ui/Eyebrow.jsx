import React from 'react';
import SkillLinkIcon from './SkillLinkIcon';

export default function Eyebrow({
  children,
  iconName,
  icon: CustomIcon,
  color = 'var(--primary-blue)',
  iconBgColor,
  iconColor = '#FFFFFF',
  showDot = true,
  dotColor,
  filledIcon = true,
  className = '',
}) {
  const resolvedBadgeBg = iconBgColor || color;
  const resolvedDotColor = dotColor || color;

  return (
    <span
      style={{ color }}
      className={`
        inline-flex
        items-center
        gap-2
        rounded-full
        py-1.5
        px-3.5
        bg-surface-elevated
        border
        border-border-subtle/80
        shadow-[0_2px_8px_-2px_rgba(11,45,122,0.06)]
        text-xs
        leading-[20px]
        font-bold
        tracking-[0.12px]
        whitespace-nowrap
        select-none
        ${className}
      `}
    >
      {iconName && (
        filledIcon ? (
          <span
            style={{ backgroundColor: resolvedBadgeBg, color: iconColor }}
            className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full shrink-0"
          >
            <SkillLinkIcon name={iconName} size={11} strokeWidth={2.5} />
          </span>
        ) : (
          <SkillLinkIcon
            name={iconName}
            size={16}
            color={iconBgColor || color}
            strokeWidth={2.2}
          />
        )
      )}

      {!iconName && CustomIcon && (
        filledIcon ? (
          <span
            style={{ backgroundColor: resolvedBadgeBg, color: iconColor }}
            className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full shrink-0"
          >
            <CustomIcon className="w-[11px] h-[11px]" strokeWidth={2.5} />
          </span>
        ) : (
          <CustomIcon
            className="w-4 h-4 shrink-0"
            style={{ color: iconBgColor || color }}
            strokeWidth={2.2}
          />
        )
      )}

      {!iconName && !CustomIcon && showDot && (
        <span
          style={{ backgroundColor: resolvedDotColor }}
          className="w-2 h-2 rounded-full shrink-0"
        />
      )}

      {children}
    </span>
  );
}
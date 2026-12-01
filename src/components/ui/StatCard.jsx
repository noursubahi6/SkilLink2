import React from 'react';
import SkillLinkIcon from './SkillLinkIcon';

export default function StatCard({
  value,
  label,
  valueColor = 'var(--primary-blue)',
  iconName,
  icon: CustomIcon,
  iconColor = 'var(--primary-blue)',
  reverseText = false,
  className = '',
}) {
  const hasIcon = Boolean(iconName || CustomIcon);

  return (
    <div
      className={`
        bg-surface-elevated
        dark:bg-surface-elevated/65
        dark:backdrop-blur-md
        rounded-[12px]
        p-3.5
        border
        border-border-subtle/70
        dark:border-white/15
        shadow-[0_6px_18px_-4px_rgba(11,45,122,0.08)]
        dark:shadow-[0_8px_24px_-4px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.12)]
        transition-all
        duration-200
        hover:-translate-y-0.5
        dark:hover:bg-surface-elevated/85
        dark:hover:border-white/25
        ${hasIcon ? 'flex items-center gap-3' : 'flex flex-col justify-center gap-1'}
        ${className}
      `}
    >
      {/* مربع الأيقونة على الطرف */}
      {hasIcon && (
        <div
          style={{ color: iconColor }}
          className="w-[36px] h-[36px] rounded-[8px] bg-surface-elevated dark:bg-white/10 border border-border-subtle dark:border-white/15 flex items-center justify-center shrink-0"
        >
          {iconName ? (
            <SkillLinkIcon name={iconName} size={18} strokeWidth={2.2} />
          ) : (
            <CustomIcon className="w-[18px] h-[18px]" />
          )}
        </div>
      )}

      {/* النصوص */}
      <div className="flex flex-col items-start min-w-0">
        {reverseText ? (
          <>
            <span className="text-[11px] font-medium text-text-muted leading-tight">
              {label}
            </span>
            <span
              style={{ color: valueColor }}
              className="text-sm sm:text-[15px] font-extrabold leading-snug mt-0.5"
            >
              {value}
            </span>
          </>
        ) : (
          <>
            <span
              dir="ltr"
              style={{ color: valueColor }}
              className="text-xl sm:text-2xl font-extrabold leading-tight"
            >
              {value}
            </span>
            <span className="text-[11px] sm:text-xs font-medium text-text-muted leading-snug">
              {label}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
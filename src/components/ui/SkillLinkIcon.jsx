import * as LucideIcons from 'lucide-react';

export default function SkillLinkIcon({
  name,
  size = 20,
  color = 'currentColor',
  strokeWidth = 2,
  className = '',
  ...props
}) {
  const IconComponent = LucideIcons[name];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in lucide-react`);
    return null;
  }

  return (
    <IconComponent
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      className={`shrink-0 ${className}`}
      {...props}
    />
  );
}
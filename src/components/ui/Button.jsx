import { Link } from 'react-router-dom';

const sizeClasses = {
  sm: 'px-3.5 py-1.5 text-xs gap-1.5 rounded-lg',
  md: 'px-5 py-2.5 text-sm gap-2 rounded-xl',
  lg: 'px-7 py-3.5 text-base gap-2.5 rounded-xl',
};

const variantClasses = {
  primary:
    'bg-primary-blue text-white hover:bg-primary-blue-80 shadow-sm',
  secondary:
    'bg-secondary-blue text-primary-blue hover:bg-secondary-blue-80',
  accent:
    'bg-accent-orange text-ink-black hover:bg-accent-orange-80 shadow-sm',
  gold:
    'bg-golden-yellow text-ink-black hover:bg-golden-yellow-80 shadow-sm',
  outline:
    'border border-border-strong text-text-primary hover:bg-surface-elevated',
  ghost:
    'text-text-primary hover:bg-surface',
  custom:
    '',
};

export default function Button({
  children,
  to,
  href,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  onClick,
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const combinedClasses = `${baseStyles} ${sizeClasses[size] || sizeClasses.md} ${
    variantClasses[variant] ?? variantClasses.primary
  } ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={combinedClasses} onClick={onClick} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedClasses} onClick={onClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={combinedClasses}
      {...props}
    >
      {children}
    </button>
  );
}

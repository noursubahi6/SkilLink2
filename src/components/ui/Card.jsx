import { useState } from "react";
import { Link } from "react-router-dom";

function Card({
  children,
  to,
  icon: Icon,
  iconVariant = "blue", // "blue" | "orange" | "yellow" | "muted"
  badge,
  size = "md",
  variant = "surface", // "surface" | "elevated" | "neutral"
  interactive = false,
  className = "",
  style = {},
  onClick,
  onMouseEnter,
  onMouseLeave,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  ...props
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const sizes = {
    sm: "p-4 rounded-[14px] gap-2.5 text-xs",
    md: "p-5 sm:p-6 rounded-[18px] gap-3.5 text-sm",
    lg: "p-6 sm:p-8 rounded-[22px] gap-4 text-sm sm:text-base",
    wide: "px-5 py-4 sm:px-7 sm:py-5 rounded-[18px] gap-4 text-sm",
  };

  // أسطح الكاردات حسب index.css والصور
  const variants = {
    surface:
      "bg-[var(--surface)] border border-[var(--border-subtle)] text-[var(--text-primary)]",
    elevated:
      "bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)]",
    neutral:
      "bg-[var(--bg-neutral)] border border-[var(--border-subtle)] text-[var(--text-primary)]",
  };

  // ألوان مربع/دائرة الأيقونة مستمدة مباشرة من index.css
  const iconStyles = {
    blue: {
      backgroundColor: "var(--primary-blue)",
      color: "#FFFFFF",
    },
    orange: {
      backgroundColor: "var(--accent-orange)",
      color: "#FFFFFF",
    },
    yellow: {
      backgroundColor: "var(--golden-yellow)",
      color: "#1E1B4B",
    },
    muted: {
      backgroundColor: "var(--secondary-blue)",
      color: "var(--primary-blue)",
    },
  };

  const canInteract = Boolean(interactive || to || onClick);

  const getMotionStyle = () => {
    const baseShadow =
      variant === "elevated"
        ? "0 6px 18px rgba(55, 48, 170, 0.05)"
        : "0 4px 14px rgba(0, 0, 0, 0.04)";

    if (!canInteract) {
      return {
        boxShadow: baseShadow,
        ...style,
      };
    }

    return {
      boxShadow: isPressed
        ? "0 2px 8px rgba(0, 0, 0, 0.08)"
        : isHovered
        ? "0 12px 24px rgba(0, 0, 0, 0.09)"
        : baseShadow,
      transform: isPressed
        ? "translateY(-1px) scale(0.99)"
        : isHovered
        ? "translateY(-3px) scale(1)"
        : "translateY(0px) scale(1)",
      transition:
        "transform 250ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 250ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease",
      ...style,
    };
  };

  const combinedClasses = [
    "flex flex-col max-w-full",
    sizes[size] || sizes.md,
    variants[variant] || variants.surface,
    canInteract ? "cursor-pointer select-none" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handlers = {
    onClick,
    onMouseEnter: (e) => {
      if (canInteract) setIsHovered(true);
      onMouseEnter?.(e);
    },
    onMouseLeave: (e) => {
      setIsHovered(false);
      setIsPressed(false);
      onMouseLeave?.(e);
    },
    onPointerDown: (e) => {
      if (canInteract) setIsPressed(true);
      onPointerDown?.(e);
    },
    onPointerUp: (e) => {
      setIsPressed(false);
      onPointerUp?.(e);
    },
    onPointerCancel: (e) => {
      setIsPressed(false);
      onPointerCancel?.(e);
    },
  };

  const content = (
    <>
      {(Icon || badge) && (
        <div className="flex items-center justify-between gap-3">
          {Icon ? (
            <span
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl shrink-0"
              style={iconStyles[iconVariant] || iconStyles.blue}
            >
              <Icon className="w-5 h-5" />
            </span>
          ) : (
            <span />
          )}
          {badge && <div>{badge}</div>}
        </div>
      )}
      {children}
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        className={combinedClasses}
        style={getMotionStyle()}
        {...handlers}
        {...props}
      >
        {content}
      </Link>
    );
  }

  return (
    <div
      className={combinedClasses}
      style={getMotionStyle()}
      {...handlers}
      {...props}
    >
      {content}
    </div>
  );
}

export default Card;
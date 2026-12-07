
import SkillLinkIcon from "../../../components/ui/SkillLinkIcon";

export default function LoginInput({
  id,
  label,
  type = "text",
  placeholder,
  autoComplete,
  icon,
  registration,
  error,
  action,
}) {
  const isPassword = id === "password";
  const isEmail = type === "email" || id === "email";

  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className="block text-xs sm:text-sm font-bold text-right"
        style={{
          color: "var(--primary-blue)",
          marginBottom: "7px",
        }}
      >
        {label}
      </label>

      <div className="relative w-full">
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          dir={isEmail ? "ltr" : "rtl"}
          aria-invalid={Boolean(error)}
          {...registration}
          className="w-full h-[38px] border text-xs sm:text-sm outline-none transition-all duration-200 focus:ring-2 focus:ring-blue-500/20 placeholder:text-[var(--text-muted)]"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: error
              ? "var(--color-error)"
              : "var(--border-subtle)",
            color: "var(--text-primary)",
            textAlign: isEmail ? "left" : "right",
            paddingLeft: action || isPassword ? "46px" : "14px",
            paddingRight: icon ? "42px" : "14px",
            borderRadius: "10px",
          }}
        />

        {icon && (
          <span
            className="pointer-events-none absolute"
            style={{
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
            }}
          >
            <SkillLinkIcon
              name={icon}
              size={15}
              color="var(--text-muted)"
            />
          </span>
        )}

        {action && (
          <span
            className="absolute"
            style={{
              left: "10px",
              top: "50%",
              transform: "translateY(-50%)",
            }}
          >
            {action}
          </span>
        )}
      </div>

      {error && (
        <p
          className="text-xs font-medium text-right"
          style={{
            color: "var(--color-error)",
            marginTop: "5px",
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
}

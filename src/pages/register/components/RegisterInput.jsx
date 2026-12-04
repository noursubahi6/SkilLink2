import SkillLinkIcon from "../../../components/ui/SkillLinkIcon";

export default function RegisterInput({
  id,
  label,
  type = "text",
  placeholder,
  autoComplete,
  icon,
  error,
  registration,
  action,
}) {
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
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...registration}
          className="w-full h-[38px] border text-right text-xs sm:text-sm outline-none transition-all duration-200 focus:ring-2 focus:ring-blue-100 placeholder:text-[#7f8ead]"
          style={{
            backgroundColor: "#FFFFFF",
            borderColor: error ? "var(--color-error)" : "#DFE6F0",
            color: "#111111",
            paddingInlineStart: action ? "44px" : "14px",
            paddingInlineEnd: icon ? "38px" : "14px",
            borderRadius: "10px",
          }}
        />

        {icon && (
          <span
            className="pointer-events-none"
            style={{
              position: "absolute",
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
            }}
          >
            <SkillLinkIcon
              name={icon}
              size={15}
              color="#5c7699"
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
          id={`${id}-error`}
          role="alert"
          className="text-xs font-medium text-right"
          style={{ color: "var(--color-error)", marginTop: "5px" }}
        >
          {error}
        </p>
      )}
    </div>
  );
}
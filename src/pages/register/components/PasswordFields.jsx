import SkillLinkIcon from "../../../components/ui/SkillLinkIcon";
import RegisterInput from "./RegisterInput";

function PasswordToggle({ visible, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={visible ? `إخفاء ${label}` : `إظهار ${label}`}
      className="cursor-pointer touch-manipulation rounded p-1"
      style={{
        color: visible ? "var(--primary-blue)" : "var(--text-muted)",
      }}
    >
      <SkillLinkIcon name={visible ? "EyeOff" : "Eye"} size={15} />
    </button>
  );
}

export default function PasswordFields({
  register,
  watch,
  errors,
  showPassword,
  setShowPassword,
  showConfirmPassword,
  setShowConfirmPassword,
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <RegisterInput
        id="password"
        label="كلمة المرور"
        type={showPassword ? "text" : "password"}
        placeholder="•••••••••"
        autoComplete="new-password"
        icon="Lock"
        error={errors.password?.message}
        registration={register("password", {
          required: "كلمة المرور مطلوبة",
          minLength: {
            value: 6,
            message: "كلمة المرور يجب أن تكون 6 أحرف على الأقل",
          },
        })}
        action={
          <PasswordToggle
            visible={showPassword}
            onClick={() => setShowPassword((value) => !value)}
            label="كلمة المرور"
          />
        }
      />

      <RegisterInput
        id="confirmPassword"
        label="تأكيد كلمة المرور"
        type={showConfirmPassword ? "text" : "password"}
        placeholder="•••••••••"
        autoComplete="new-password"
        icon="Lock"
        error={errors.confirmPassword?.message}
        registration={register("confirmPassword", {
          required: "يرجى تأكيد كلمة المرور",
          validate: (value) =>
            value === watch("password") || "كلمتا المرور غير متطابقتين",
        })}
        action={
          <PasswordToggle
            visible={showConfirmPassword}
            onClick={() => setShowConfirmPassword((value) => !value)}
            label="تأكيد كلمة المرور"
          />
        }
      />
    </div>
  );
}

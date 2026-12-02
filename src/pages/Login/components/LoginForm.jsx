import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { AtSign, LockKeyhole, Eye, EyeOff, ArrowLeft, CheckCircle2 } from "lucide-react";
import Button from "../../../components/ui/Button";
import { loginValidationRules } from "../../../utils/validation/loginValidation";

export default function LoginForm({ onSubmit, isPending = false, serverError = "" }) {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  return (
    <div
      className="w-full rounded-2xl"
      style={{
        maxWidth: "820px",
        backgroundColor: "var(--surface-elevated)",
        border: "1px solid var(--border-subtle)",
        paddingInline: "var(--space-2xl)",
        paddingBlock: "var(--space-2xl)",
        boxShadow: "0 14px 40px rgba(0, 0, 0, 0.06)",
      }}
    >
      {/* ترويسة البطاقة */}
      <div className="flex flex-col items-start text-start" style={{ marginBottom: "var(--space-lg)" }}>
        <span
          className="inline-flex items-center rounded-full text-xs font-semibold"
          style={{
            backgroundColor: "var(--bg-neutral)",
            color: "var(--text-secondary)",
            paddingInline: "var(--space-md)",
            paddingBlock: "var(--space-xs)",
            gap: "var(--space-xs)",
            marginBottom: "var(--space-sm)",
          }}
        >
          <span
            aria-hidden="true"
            className="rounded-full"
            style={{
              width: "6px",
              height: "6px",
              backgroundColor: "var(--primary-blue)",
            }}
          />
          <span>أهلاً بعودتك مجدداً</span>
        </span>

        <h1
          className="font-extrabold text-2xl sm:text-3xl m-0"
          style={{
            color: "var(--primary-blue)",
            marginBottom: "var(--space-xs)",
          }}
        >
          أهلاً بعودتك!
        </h1>

        <p
          className="text-sm m-0"
          style={{ color: "var(--text-secondary)" }}
        >
          سجّل دخولك وتابع رحلة تبادل المهارات واستثمار رصيد ساعاتك.
        </p>
      </div>

      {/* رسالة خطأ السيرفر إن وجدت */}
      {serverError && (
        <div
          role="alert"
          className="rounded-lg text-sm font-medium"
          style={{
            backgroundColor: "var(--surface)",
            border: "1px solid var(--color-error)",
            color: "var(--color-error)",
            paddingInline: "var(--space-md)",
            paddingBlock: "var(--space-sm)",
            marginBottom: "var(--space-md)",
          }}
        >
          {serverError}
        </div>
      )}

      {/* نموذج الإدخال */}
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* البريد الإلكتروني */}
        <div style={{ marginBottom: "var(--space-md)" }}>
          <label
            htmlFor="login-email"
            className="block text-sm font-bold"
            style={{
              color: "var(--text-primary)",
              marginBottom: "var(--space-xs)",
            }}
          >
            البريد الإلكتروني
          </label>

          <div className="relative flex items-center">
            <span
              className="pointer-events-none absolute flex items-center"
              style={{
                right: "var(--space-md)",
                color: "var(--text-muted)",
              }}
            >
              <AtSign size={18} />
            </span>

            <input
              id="login-email"
              type="email"
              dir="ltr"
              autoComplete="email"
              placeholder="name@example.com"
              disabled={isPending}
              {...register("email", loginValidationRules.email)}
              className="w-full rounded-xl text-sm outline-none transition-colors duration-150 text-left"
              style={{
                backgroundColor: "var(--surface-elevated)",
                color: "var(--text-primary)",
                border: `1px solid ${
                  errors.email ? "var(--color-error)" : "var(--border-subtle)"
                }`,
                paddingBlock: "var(--space-sm)",
                paddingRight: "2.75rem",
                paddingLeft: "var(--space-md)",
                height: "46px",
              }}
            />
          </div>

          {errors.email && (
            <p
              className="text-xs font-medium m-0"
              style={{
                color: "var(--color-error)",
                marginTop: "var(--space-xs)",
              }}
            >
              {errors.email.message}
            </p>
          )}
        </div>

        {/* كلمة المرور */}
        <div style={{ marginBottom: "var(--space-md)" }}>
          <label
            htmlFor="login-password"
            className="block text-sm font-bold"
            style={{
              color: "var(--text-primary)",
              marginBottom: "var(--space-xs)",
            }}
          >
            كلمة المرور
          </label>

          <div className="relative flex items-center">
            <span
              className="pointer-events-none absolute flex items-center"
              style={{
                right: "var(--space-md)",
                color: "var(--text-muted)",
              }}
            >
              <LockKeyhole size={18} />
            </span>

            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              dir="ltr"
              autoComplete="current-password"
              placeholder="••••••••"
              disabled={isPending}
              {...register("password", loginValidationRules.password)}
              className="w-full rounded-xl text-sm outline-none transition-colors duration-150 text-left"
              style={{
                backgroundColor: "var(--surface-elevated)",
                color: "var(--text-primary)",
                border: `1px solid ${
                  errors.password ? "var(--color-error)" : "var(--border-subtle)"
                }`,
                paddingBlock: "var(--space-sm)",
                paddingRight: "2.75rem",
                paddingLeft: "2.75rem",
                height: "46px",
              }}
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
              className="absolute flex items-center justify-center transition-opacity hover:opacity-80 cursor-pointer"
              style={{
                left: "var(--space-md)",
                color: "var(--text-muted)",
                background: "transparent",
                border: "none",
                padding: 0,
              }}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {errors.password && (
            <p
              className="text-xs font-medium m-0"
              style={{
                color: "var(--color-error)",
                marginTop: "var(--space-xs)",
              }}
            >
              {errors.password.message}
            </p>
          )}
        </div>

        {/* تذكرني + نسيت كلمة المرور */}
        <div
          className="flex items-center justify-between text-xs sm:text-sm"
          style={{ marginBottom: "var(--space-lg)" }}
        >
          <label
            htmlFor="login-remember"
            className="inline-flex items-center cursor-pointer select-none"
            style={{
              color: "var(--text-secondary)",
              gap: "var(--space-sm)",
            }}
          >
            <input
              id="login-remember"
              type="checkbox"
              disabled={isPending}
              {...register("remember")}
              className="rounded cursor-pointer"
              style={{
                accentColor: "var(--primary-blue)",
                width: "16px",
                height: "16px",
              }}
            />
            <span>تذكرني على هذا الجهاز</span>
          </label>

          <Link
            to="/forgot-password"
            className="font-bold transition-opacity hover:opacity-80"
            style={{ color: "var(--primary-blue)" }}
          >
            نسيت كلمة المرور؟
          </Link>
        </div>

        {/* زر تسجيل الدخول باستخدام المكون المشترك Button */}
        <Button
          type="submit"
          size="lg"
          disabled={isPending}
          className="w-full justify-center rounded-xl font-bold"
          style={{
            backgroundColor: "var(--primary-blue)",
            color: "#FFFFFF",
            gap: "var(--space-sm)",
          }}
        >
          <span>{isPending ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}</span>
          {!isPending && <ArrowLeft size={18} />}
        </Button>

        {/* رابط إنشاء حساب */}
        <p
          className="text-center text-xs sm:text-sm m-0"
          style={{
            color: "var(--text-secondary)",
            marginTop: "var(--space-md)",
          }}
        >
          ليس لديك حساب بعد؟{" "}
          <Link
            to="/register"
            className="font-bold transition-opacity hover:opacity-80"
            style={{ color: "var(--primary-blue)" }}
          >
            أنشئ حساباً جديداً مجاناً
          </Link>
        </p>
      </form>

      {/* الشريط السفلي داخل البطاقة */}
      <div
        className="flex items-center justify-center text-xs"
        style={{
          borderTop: "1px solid var(--border-subtle)",
          marginTop: "var(--space-xl)",
          paddingTop: "var(--space-md)",
          color: "var(--text-muted)",
          gap: "var(--space-xs)",
        }}
      >
        <CheckCircle2
          size={16}
          style={{ color: "var(--color-success)", flexShrink: 0 }}
        />
        <span>منصة التبادل المعرفي التشاركي التكافلي الأولى في العالم العربي</span>
      </div>
    </div>
  );
}
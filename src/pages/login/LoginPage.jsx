import { useNavigate, useLocation, Navigate } from "react-router-dom";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import SkillLinkIcon from "../../components/ui/SkillLinkIcon";
import useLogin from "../../hooks/auth/useLogin";
import { useAuthStore, selectIsLoggedIn } from "../../store/useAuthStore";

import LoginWelcome from "./components/LoginWelcome";
import LoginInput from "./components/LoginInput";
import LoginRememberOptions from "./components/LoginRememberOptions";
import LoginBottom from "./components/LoginBottom";

const DEFAULT_REDIRECT = "/dashboard";

const getRedirectPath = (location) => {
  const from = location.state?.from;
  if (!from?.pathname) return DEFAULT_REDIRECT;

  if (from.pathname.startsWith("/login") || from.pathname.startsWith("/register")) {
    return DEFAULT_REDIRECT;
  }

  return `${from.pathname}${from.search || ""}${from.hash || ""}`;
};

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const isLoggedIn = useAuthStore(selectIsLoggedIn);

  const [showPassword, setShowPassword] = useState(false);
  const [sessionError, setSessionError] = useState("");

  const redirectTo = getRedirectPath(location);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: "", password: "", remember: false },
    mode: "onTouched",
  });

  const { mutate: submitLogin, isPending, isError, error } = useLogin();

  const onSubmit = (values) => {
    setSessionError("");

    submitLogin(
      {
        email: values.email,
        password: values.password,
      },
      {
        onSuccess: (response) => {
          const token =
            response?.token ||
            response?.accessToken ||
            response?.data?.token ||
            response?.data?.accessToken;

          const refreshToken =
            response?.refreshToken || response?.data?.refreshToken;

          const user = response?.user || response?.data?.user;

          if (!token) {
            setSessionError("تعذّر إنشاء الجلسة، حاول مرة أخرى.");
            return;
          }

          if (refreshToken) {
            localStorage.setItem("refreshToken", refreshToken);
          }

          useAuthStore.getState().setAuth({ user, token, refreshToken });

          navigate(redirectTo, { replace: true });
        },
        onError: (err) => {
          console.error("Login failed:", err);
        },
      },
    );
  };

  if (isLoggedIn && !isPending) {
    return <Navigate to={redirectTo} replace />;
  }

  const showError = isError || Boolean(sessionError);
  const errorMessage =
    sessionError ||
    error?.response?.data?.message ||
    error?.message ||
    "تعذّر تسجيل الدخول، تحقق من البريد الإلكتروني وكلمة المرور.";

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="w-[83vw] max-w-[1120px] max-sm:w-[calc(100vw-32px)] mx-auto py-8 sm:py-12"
      dir="rtl"
    >
      <Card
        variant="elevated"
        size="lg"
        className="w-full !max-w-none !rounded-[12px] !p-5 sm:!p-8 lg:!p-[40px]"
        style={{
          backgroundColor: "var(--surface-elevated)",
          border: "1px solid var(--border-subtle)",
          boxShadow: "0 4px 12px rgba(20, 43, 80, 0.18)",
        }}
      >
        <LoginWelcome />

        {showError && (
          <div
            role="alert"
            className="mb-4 rounded-lg border border-error bg-error/10 text-error px-3 py-2 text-right text-xs sm:text-sm font-medium"
          >
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-[14px]">
          <LoginInput
            id="email"
            label="البريد الإلكتروني"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            icon="AtSign"
            error={errors.email?.message}
            registration={register("email", {
              required: "البريد الإلكتروني مطلوب",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "أدخل بريداً إلكترونياً صحيحاً",
              },
            })}
          />

          <LoginInput
            id="password"
            label="كلمة المرور"
            type={showPassword ? "text" : "password"}
            placeholder="•••••••••"
            autoComplete="current-password"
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
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                className={`touch-manipulation cursor-pointer rounded p-1 transition-colors ${
                  showPassword ? "text-primary-blue" : "text-text-muted"
                }`}
              >
                <SkillLinkIcon name={showPassword ? "EyeOff" : "Eye"} size={15} />
              </button>
            }
          />

          <LoginRememberOptions register={register} />

          <motion.div
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="w-full touch-manipulation mt-[7px]"
          >
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={isPending}
              className="w-full h-[40px] touch-manipulation transition-all duration-150 !rounded-[9px] shadow-sm active:brightness-90"
              style={{
                backgroundColor: "var(--primary-blue)",
                color: "#FFFFFF",
              }}
            >
              <span>{isPending ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}</span>
              <SkillLinkIcon name="ArrowLeft" size={18} />
            </Button>
          </motion.div>
        </form>

        <LoginBottom />
      </Card>
    </motion.section>
  );
}
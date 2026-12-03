import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import SkillLinkIcon from "../../components/ui/SkillLinkIcon";
import useLogin from "../../hooks/auth/useLogin";
import { useAuthStore } from "../../store/useAuthStore";

import LoginWelcome from "./components/LoginWelcome";
import LoginInput from "./components/LoginInput";
import LoginRememberOptions from "./components/LoginRememberOptions";
import LoginBottom from "./components/LoginBottom";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitPressed, setIsSubmitPressed] = useState(false);

  // المسار الذي كان يريد المستخدم دخوله (مثل /skills) أو /skills افتراضياً
const redirectTo = location.state?.from?.pathname || "/dashboard";
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: "", password: "", remember: false },
    mode: "onTouched",
  });

  const {
    mutate: submitLogin,
    isPending,
    isError,
    error,
  } = useLogin();

  const onSubmit = (values) => {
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

          const userObj = response?.user || response?.data?.user;

          if (token) {
            if (values.remember) {
              localStorage.setItem("token", token);
            } else {
              sessionStorage.setItem("token", token);
            }
          }

          if (userObj) {
            localStorage.setItem("user", JSON.stringify(userObj));
          }

          // حفظ الجلسة في Zustand store ليقرأها الهيدر و ProtectedRoute فوراً
          const authState = useAuthStore.getState();
          if (typeof authState.setAuth === "function") {
            authState.setAuth({
              user: userObj,
              accessToken: token,
              refreshToken,
            });
          } else if (typeof authState.login === "function") {
            authState.login({ user: userObj, token });
          }

          // الانتقال إلى /skills (أو الصفحة المحمية التي جاء منها)
          navigate(redirectTo, { replace: true });
        },
        onError: (err) => {
          console.error("Login failed:", err);
        },
      }
    );
  };

  const serverErrorMessage =
    error?.response?.data?.message ||
    error?.message ||
    "تعذّر تسجيل الدخول، تحقق من البريد الإلكتروني وكلمة المرور.";

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="w-full max-w-[1120px] mx-auto"
      dir="rtl"
    >
      <Card
        variant="elevated"
        size="lg"
        className="w-full !max-w-none !rounded-[12px] !p-5 sm:!p-8 lg:!p-[40px]"
        style={{
          backgroundColor: "#FFFFFF",
          border: "1px solid #E9EEF5",
          boxShadow: "0 4px 12px rgba(20, 43, 80, 0.10)",
        }}
      >
        <LoginWelcome />

        {isError && (
          <div
            role="alert"
            className="mb-4 rounded-lg border px-3 py-2 text-right text-xs sm:text-sm font-medium"
            style={{
              borderColor: "var(--color-error)",
              color: "var(--color-error)",
              backgroundColor: "#FFF8F8",
            }}
          >
            {serverErrorMessage}
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col"
          style={{ gap: "14px" }}
        >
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
                aria-label={
                  showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
                }
                className="touch-manipulation cursor-pointer rounded p-1"
                style={{
                  color: showPassword
                    ? "var(--primary-blue)"
                    : "var(--text-muted)",
                }}
              >
                <SkillLinkIcon
                  name={showPassword ? "EyeOff" : "Eye"}
                  size={15}
                />
              </button>
            }
          />

          <LoginRememberOptions register={register} />

          <motion.div
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            onPointerDown={() => setIsSubmitPressed(true)}
            onPointerUp={() => setIsSubmitPressed(false)}
            onPointerCancel={() => setIsSubmitPressed(false)}
            onPointerLeave={() => setIsSubmitPressed(false)}
            className="w-full touch-manipulation"
            style={{ marginTop: "7px" }}
          >
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={isPending}
              className="w-full h-[40px] touch-manipulation transition-all duration-150 !rounded-[9px]"
              style={{
                backgroundColor: isSubmitPressed
                  ? "var(--primary-blue-80)"
                  : "var(--primary-blue)",
                boxShadow: "0 2px 5px rgba(18, 49, 125, 0.16)",
              }}
            >
              <span>
                {isPending ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
              </span>
              <SkillLinkIcon name="ArrowLeft" size={18} />
            </Button>
          </motion.div>
        </form>

        <LoginBottom />
      </Card>
    </motion.section>
  );
}
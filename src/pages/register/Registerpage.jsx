import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { motion } from "motion/react";

import Card from "../../components/ui/Card";
import Eyebrow from "../../components/ui/Eyebrow";
import useRegister from "../../hooks/auth/useRegister";

import RegisterInput from "./components/RegisterInput";
import PasswordFields from "./components/PasswordFields";
import TermsCheckbox from "./components/TermsCheckbox";
import RegisterButton from "./components/RegisterButton";
import GoogleRegisterButton from "./components/GoogleRegisterButton";
import RegisterLoginLink from "./components/RegisterLoginLink";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
    mode: "onTouched",
  });

  const {
    mutate: submitRegister,
    isPending,
    isError,
    error,
    isSuccess,
    data,
  } = useRegister({
    onSuccess: () => {
      reset();
    },
  });

  const onSubmit = (values) => {
    submitRegister({
      name: values.name,
      email: values.email,
      phone: values.phone,
      password: values.password,
      sessionPreference: "ONLINE",
    });
  };

  const serverErrorMessage =
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    "تعذّر إنشاء الحساب، يرجى المحاولة مرة أخرى.";

  const successMessage = data?.message || "تم إنشاء الحساب بنجاح.";

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="w-[83vw] max-w-[1120px] max-sm:w-[calc(100vw-32px)] mx-auto"
    >
      <Card
        variant="elevated"
        size="lg"
        className="w-full !max-w-none !rounded-[12px] !p-5 sm:!p-8 lg:!p-[40px]"
        style={{
          backgroundColor: "#FFFFFF",
          border: "1px solid #E9EEF5",
          boxShadow: "0 4px 12px rgba(20, 43, 80, 0.18)",
        }}
      >
        <div className="flex justify-start mb-3">
          <Eyebrow
            color="var(--golden-yellow)"
            style={{
              backgroundColor: "#FFFFFF",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
              borderRadius: "30px",
              padding: "7px 15px",
            }}
          >
            <span
              aria-hidden="true"
              className="inline-block w-[6px] h-[6px] rounded-full shrink-0"
              style={{ backgroundColor: "var(--golden-yellow)" }}
            />
            <span style={{ color: "var(--golden-yellow)" }}>
              انضم إلى مجتمع التكافل المعرفي التشاركي
            </span>
          </Eyebrow>
        </div>

        <div
          className="text-right flex flex-col"
          style={{ gap: "8px", marginBottom: "24px" }}
        >
          <h1
            className="text-[26px] sm:text-[30px] font-extrabold m-0 leading-tight"
            style={{ color: "var(--primary-blue)" }}
          >
            إنشاء حساب جديد
          </h1>
          <p
            className="text-xs sm:text-sm m-0 leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            سجّل وابدأ رحلة تبادل المهارات والخبرات بلا وساطة مالية - ساعتك هي عملتك الحقيقة.
          </p>
        </div>

        {isError && (
          <div
            role="alert"
            className="text-xs sm:text-sm font-medium border text-right"
            style={{
              marginBottom: "16px",
              padding: "10px 14px",
              borderRadius: "8px",
              borderColor: "var(--color-error)",
              color: "var(--color-error)",
              backgroundColor: "#FFF8F8",
            }}
          >
            {serverErrorMessage}
          </div>
        )}

        {isSuccess && (
          <div
            role="status"
            className="text-xs sm:text-sm font-medium border text-right"
            style={{
              marginBottom: "16px",
              padding: "10px 14px",
              borderRadius: "8px",
              borderColor: "var(--color-success)",
              color: "var(--color-success)",
              backgroundColor: "#F2FBF6",
            }}
          >
            <p className="m-0">{successMessage}</p>
            <Link
              to="/login"
              className="inline-block mt-2 font-bold underline"
              style={{ color: "var(--primary-blue)" }}
            >
              الانتقال إلى تسجيل الدخول
            </Link>
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col"
          style={{ gap: "22px" }}
        >
          <RegisterInput
            id="name"
            label="الاسم الكامل"
            type="text"
            placeholder="مثال: ريم القحطاني أو سامر الراوي"
            autoComplete="name"
            icon="UserRound"
            error={errors.name?.message}
            registration={register("name", {
              required: "الاسم الكامل مطلوب",
              minLength: {
                value: 2,
                message: "الاسم يجب أن يتكون من حرفين على الأقل",
              },
              maxLength: {
                value: 100,
                message: "الاسم طويل جداً",
              },
            })}
          />

          <RegisterInput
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

          <RegisterInput
            id="phone"
            label="رقم الهاتف"
            type="tel"
            placeholder="0912345678"
            autoComplete="tel"
            icon="Phone"
            error={errors.phone?.message}
            registration={register("phone", {
              required: "رقم الهاتف مطلوب",
              pattern: {
                value: /^\d{8,15}$/,
                message: "يجب أن يتكون رقم الهاتف من 8 إلى 15 رقماً",
              },
            })}
          />

          <PasswordFields
            register={register}
            watch={watch}
            errors={errors}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            showConfirmPassword={showConfirmPassword}
            setShowConfirmPassword={setShowConfirmPassword}
          />

          <TermsCheckbox
            register={register}
            error={errors.terms?.message}
          />

          <RegisterButton isPending={isPending} />
        </form>

        <GoogleRegisterButton />
        <RegisterLoginLink />
      </Card>
    </motion.section>
  );
}
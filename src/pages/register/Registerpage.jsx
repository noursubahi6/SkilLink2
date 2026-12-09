import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";

import Card from "../../components/ui/Card";
import Eyebrow from "../../components/ui/Eyebrow";
import useRegister from "../../hooks/auth/useRegister";

import RegisterInput from "./components/RegisterInput";
import PasswordFields from "./components/PasswordFields";
import TermsCheckbox from "./components/TermsCheckbox";
import RegisterButton from "./components/RegisterButton";
import GoogleRegisterButton from "./components/GoogleRegisterButton";
import RegisterLoginLink from "./components/RegisterLoginLink";
import BrandLoader from "../../components/ui/BrandLoader";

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
      className="w-full max-w-[600px] max-sm:w-[calc(100vw-32px)] mx-auto py-8 sm:py-12"
      dir="rtl"
    >
     <Card
        variant="elevated"
        size="lg"
        className="relative overflow-hidden w-full !max-w-none !rounded-[16px] !p-6 sm:!p-9 !bg-surface-elevated !border !border-border-subtle !shadow-[0_2px_8px_rgba(20,43,80,0.04)] dark:!shadow-[0_2px_10px_rgba(0,0,0,0.18)] transition-colors"
      >
        {isPending && <BrandLoader overlay text="جاري إنشاء الحساب..." />}

        <div className="flex justify-start mb-3">
          <Eyebrow className="!bg-surface !text-golden-yellow !rounded-full !px-[15px] !py-[7px] shadow-2xs border border-border-subtle/60">
            <span
              aria-hidden="true"
              className="inline-block w-[6px] h-[6px] rounded-full shrink-0 bg-golden-yellow"
            />
            <span>انضم إلى مجتمع التكافل المعرفي التشاركي</span>
          </Eyebrow>
        </div>

        <div className="text-right flex flex-col gap-2 mb-6">
          <h1 className="text-[25px] sm:text-[28px] font-extrabold m-0 leading-tight text-primary-blue">
            إنشاء حساب جديد
          </h1>
          <p className="text-xs sm:text-sm m-0 leading-relaxed text-text-muted">
            سجّل وابدأ رحلة تبادل المهارات والخبرات بلا وساطة مالية - ساعتك هي عملتك الحقيقة.
          </p>
        </div>

        {isError && (
          <div
            role="alert"
            className="mb-4 rounded-lg border border-error bg-error/10 text-error px-3 py-2 text-right text-xs sm:text-sm font-medium"
          >
            {serverErrorMessage}
          </div>
        )}

        {isSuccess && (
          <div
            role="status"
            className="mb-4 rounded-lg border border-success bg-success/10 text-success px-3 py-2 text-right text-xs sm:text-sm font-medium"
          >
            <p className="m-0">{successMessage}</p>
            <Link
              to="/login"
              className="inline-block mt-2 font-bold underline text-primary-blue hover:opacity-80"
            >
              الانتقال إلى تسجيل الدخول
            </Link>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-[18px]">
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

          <TermsCheckbox register={register} error={errors.terms?.message} />

          <RegisterButton isPending={isPending} />
        </form>

        <GoogleRegisterButton />
        <RegisterLoginLink />
      </Card>
    </motion.section>
  );
}
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
  Building2,
  BriefcaseBusiness,
  Globe2,
  MapPin,
  Users,
  UserRound,
  Mail,
  Phone,
  ContactRound,
  Lock,
  Eye,
  EyeOff,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";
import {
  MAX_COMPANY_EMPLOYEES,
  registerCompany,
} from "../../api/auth/register-company.js";
import CompanyPendingModal from "./components/CompanyPendingModal";

const inputBase =
  "h-[40px] w-full rounded-[9px] border border-border-subtle bg-surface-elevated px-3 text-[11px] font-medium text-text-primary outline-none transition-all placeholder:text-text-muted/90 focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/10";

const strongPasswordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

function Field({
  label,
  placeholder,
  icon: Icon,
  registration,
  error,
  type = "text",
  dir = "rtl",
  min,
  max,
  step,
  isPassword = false,
  showPassword = false,
  onTogglePassword,
}) {
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className="min-w-0">
      <label className="mb-[7px] block text-[10px] font-semibold leading-4 text-text-secondary">
        {label}
      </label>

      <div className="relative">
        <input
          type={inputType}
          dir={dir}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          {...registration}
          className={`${inputBase} pr-9 ${isPassword ? "pl-9" : "pl-3"}`}
        />

        {Icon && (
          <Icon
            aria-hidden="true"
            className="pointer-events-none absolute right-[11px] top-1/2 h-[14px] w-[14px] -translate-y-1/2 text-primary-blue/75"
            strokeWidth={1.8}
          />
        )}

        {isPassword && (
          <button
            type="button"
            onClick={onTogglePassword}
            aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
            className="absolute left-[10px] top-1/2 -translate-y-1/2 text-text-secondary transition-colors hover:text-primary-blue"
          >
            {showPassword ? (
              <EyeOff className="h-[14px] w-[14px]" strokeWidth={1.8} />
            ) : (
              <Eye className="h-[14px] w-[14px]" strokeWidth={1.8} />
            )}
          </button>
        )}
      </div>

      {error && <p className="mt-1 text-[10px] text-error">{error}</p>}
    </div>
  );
}

function SelectField({
  label,
  placeholder,
  icon: Icon,
  registration,
  error,
  children,
}) {
  return (
    <div className="min-w-0">
      <label className="mb-[7px] block text-[10px] font-semibold leading-4 text-text-secondary">
        {label}
      </label>

      <div className="relative">
        <select
          {...registration}
          defaultValue=""
          className={`${inputBase} appearance-none pr-9 pl-8 text-text-muted`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {children}
        </select>

        {Icon && (
          <Icon
            aria-hidden="true"
            className="pointer-events-none absolute right-[11px] top-1/2 h-[14px] w-[14px] -translate-y-1/2 text-primary-blue/75"
            strokeWidth={1.8}
          />
        )}

        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute left-[10px] top-1/2 h-[13px] w-[13px] -translate-y-1/2 text-text-secondary"
        />
      </div>

      {error && <p className="mt-1 text-[10px] text-error">{error}</p>}
    </div>
  );
}

function SectionTitle({ number, children }) {
  return (
    <h2 className="mb-5 flex items-center gap-[9px] text-[17px] font-extrabold leading-7 text-primary-blue sm:text-[18px]">
      <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-primary-blue text-[11px] font-bold text-white">
        {number}
      </span>
      {children}
    </h2>
  );
}

export default function CompanyRegisterPage() {
  const navigate = useNavigate();
  const [isPendingModalOpen, setIsPendingModalOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onTouched",
    defaultValues: {
      companyName: "",
      companyType: "",
      country: "",
      city: "",
      website: "",
      employees: "",
      responsibleName: "",
      jobTitle: "",
      email: "",
      phone: "",
      password: "",
    },
  });

  const onSubmit = async (values) => {
    setSubmitError("");

    const payload = {
      companyName: values.companyName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      password: values.password,
    };

    try {
      await registerCompany(payload);
      setIsPendingModalOpen(true);
    } catch (error) {
      if (error?.response?.status === 409) {
        setSubmitError(
          "البريد الإلكتروني أو رقم الهاتف أو اسم الشركة مستخدم مسبقاً."
        );
        return;
      }

      const backendMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "تعذر إرسال طلب التسجيل حالياً. يرجى المحاولة مرة أخرى.";
      setSubmitError(
        Array.isArray(backendMessage) ? backendMessage.join("، ") : backendMessage
      );
    }
  };

  const handleCloseModal = () => {
    setIsPendingModalOpen(false);
    setShowPassword(false);
    reset();
  };

  const handleModalLogout = () => {
    setIsPendingModalOpen(false);
    setShowPassword(false);
    reset();
    navigate("/login");
  };

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        dir="rtl"
        className="mx-auto flex min-h-full w-full items-start justify-center px-4 py-[22px] sm:px-6"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--secondary-blue) 9%, var(--bg-neutral))",
        }}
      >
        <div className="relative w-full max-w-[1000px] rounded-[18px] border border-border-subtle bg-surface-elevated px-5 pb-7 pt-7 shadow-[0_8px_28px_rgba(11,45,122,0.07)] sm:px-8 sm:pb-8 sm:pt-8 lg:px-10">
          <div className="mb-3 flex justify-center">
            <span
              className="inline-flex h-[20px] items-center rounded-full px-3 text-[9px] font-bold text-primary-blue"
              style={{ backgroundColor: "var(--golden-yellow)" }}
            >
              تسجيل الشركات
            </span>
          </div>

          <header className="mb-8 text-center sm:mb-9">
            <h1 className="mb-2 text-[21px] font-extrabold leading-[1.6] text-primary-blue sm:text-[23px]">
              انضم إلى SkillLink{" "}
              <span style={{ color: "var(--golden-yellow)" }}>كشركة</span>
            </h1>

            <p className="mx-auto max-w-[650px] text-[10px] leading-6 text-text-muted sm:text-[11px]">
              سجّل شركتك وامنح موظفيك فرصة تبادل المهارات والاستفادة من الساعات المعرفية
            </p>
          </header>

          {submitError && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-error/40 bg-error/10 p-3 text-xs font-medium text-error"
            >
              {submitError}
            </div>
          )}

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col"
          >
            {/* القسم الأول */}
            <section>
              <SectionTitle number="1">معلومات الشركة</SectionTitle>

              <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-[15px]">
                <Field
                  label="اسم الشركة"
                  placeholder="مثال: شركة آفاق للحلول الرقمية"
                  icon={Building2}
                  registration={register("companyName", {
                    required: "اسم الشركة مطلوب",
                  })}
                  error={errors.companyName?.message}
                />

                <SelectField
                  label="مجال عمل الشركة"
                  placeholder="اختر مجال الشركة"
                  icon={BriefcaseBusiness}
                  registration={register("companyType", {
                    required: "مجال عمل الشركة مطلوب",
                  })}
                  error={errors.companyType?.message}
                >
                  <option value="TECHNOLOGY">التكنولوجيا</option>
                  <option value="EDUCATION">التعليم والتدريب</option>
                  <option value="HEALTH">الصحة</option>
                  <option value="ENGINEERING">الهندسة</option>
                  <option value="BUSINESS">الأعمال والاستشارات</option>
                  <option value="OTHER">أخرى</option>
                </SelectField>

                <SelectField
                  label="الدولة"
                  placeholder="اختر الدولة"
                  icon={Globe2}
                  registration={register("country", {
                    required: "الدولة مطلوبة",
                  })}
                  error={errors.country?.message}
                >
                  <option value="SY">سوريا</option>
                  <option value="SA">السعودية</option>
                  <option value="AE">الإمارات</option>
                  <option value="JO">الأردن</option>
                  <option value="LB">لبنان</option>
                  <option value="OTHER">أخرى</option>
                </SelectField>

                <Field
                  label="المدينة"
                  placeholder="اختر المدينة"
                  icon={MapPin}
                  registration={register("city", {
                    required: "المدينة مطلوبة",
                  })}
                  error={errors.city?.message}
                />

                <Field
                  label="الموقع الإلكتروني (اختياري)"
                  placeholder="www.company.com"
                  icon={Globe2}
                  dir="ltr"
                  registration={register("website", {
                    validate: (value) =>
                      !value ||
                      /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i.test(value) ||
                      "أدخل رابطاً صحيحاً",
                  })}
                  error={errors.website?.message}
                />

                <Field
                  label={`عدد الموظفين المتوقع تسجيلهم (الحد الأقصى: ${MAX_COMPANY_EMPLOYEES})`}
                  placeholder={`أدخل عدداً من 1 إلى ${MAX_COMPANY_EMPLOYEES}`}
                  icon={Users}
                  type="number"
                  dir="ltr"
                  min={1}
                  max={MAX_COMPANY_EMPLOYEES}
                  step={1}
                  registration={register("employees", {
                    required: "حدد عدد الموظفين",
                    valueAsNumber: true,
                    validate: (value) => {
                      if (!Number.isInteger(value) || value < 1) {
                        return "أدخل رقماً صحيحاً أكبر من 0";
                      }
                      if (value > MAX_COMPANY_EMPLOYEES) {
                        return `الحد الأقصى المسموح حالياً هو ${MAX_COMPANY_EMPLOYEES} موظفين`;
                      }
                      return true;
                    },
                  })}
                  error={errors.employees?.message}
                />
              </div>
            </section>

            <div className="my-6 border-t border-border-subtle sm:my-7" />

            {/* القسم الثاني */}
            <section>
              <SectionTitle number="2">معلومات الشخص المسؤول</SectionTitle>

              <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-[15px]">
                <Field
                  label="الاسم الكامل"
                  placeholder="مثال: ريم القحطاني"
                  icon={UserRound}
                  registration={register("responsibleName", {
                    required: "اسم المسؤول مطلوب",
                  })}
                  error={errors.responsibleName?.message}
                />

                <Field
                  label="المسمى الوظيفي"
                  placeholder="مثال: مديرة الموارد البشرية"
                  icon={ContactRound}
                  registration={register("jobTitle", {
                    required: "المسمى الوظيفي مطلوب",
                  })}
                  error={errors.jobTitle?.message}
                />

                <Field
                  label="البريد الإلكتروني"
                  placeholder="name@company.com"
                  icon={Mail}
                  type="email"
                  dir="ltr"
                  registration={register("email", {
                    required: "البريد الإلكتروني مطلوب",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "أدخل بريداً إلكترونياً صحيحاً",
                    },
                  })}
                  error={errors.email?.message}
                />

                <Field
                  label="رقم الهاتف"
                  placeholder="05XXXXXXXX"
                  icon={Phone}
                  type="tel"
                  dir="ltr"
                  registration={register("phone", {
                    required: "رقم الهاتف مطلوب",
                    pattern: {
                      value: /^\+?[\d\s-]{8,18}$/,
                      message: "أدخل رقم هاتف صحيحاً",
                    },
                  })}
                  error={errors.phone?.message}
                />

                <Field
                  label="كلمة المرور"
                  placeholder="مثال: Abc@1234"
                  icon={Lock}
                  type="password"
                  dir="ltr"
                  isPassword
                  showPassword={showPassword}
                  onTogglePassword={() => setShowPassword((prev) => !prev)}
                  registration={register("password", {
                    required: "كلمة المرور مطلوبة",
                    pattern: {
                      value: strongPasswordRegex,
                      message:
                        "يجب أن تتكون من 8 أحرف على الأقل وتحتوي على حرف كبير، حرف صغير، رقم، ورمز خاص",
                    },
                  })}
                  error={errors.password?.message}
                />
              </div>
            </section>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-7 flex h-[42px] w-full items-center justify-center gap-2 rounded-[8px] bg-primary-blue text-[12px] font-bold text-white transition-all hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65 sm:mt-8"
            >
              <ArrowLeft className="h-[14px] w-[14px]" />
              {isSubmitting ? "جاري إرسال الطلب..." : "إرسال طلب التسجيل"}
            </button>
          </form>

          <p className="mt-3 text-center text-[9px] leading-5 text-text-muted">
            ستراجع إدارة المنصة طلبك، وسيتم إعلامك بنتيجة الوصول إلى لوحة المعلومات
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 text-[10px] text-text-muted">
            <span>لديك حساب بالفعل؟</span>

            <Link
              to="/login"
              className="font-bold text-primary-blue hover:underline"
            >
              تسجيل الدخول
            </Link>

            <span className="mx-1 text-border-strong">|</span>

            <span>تريد التسجيل كعميل؟</span>

            <Link
              to="/register"
              className="font-bold text-primary-blue hover:underline"
            >
              إنشاء حساب عميل
            </Link>
          </div>
        </div>
      </motion.section>

      <CompanyPendingModal
        isOpen={isPendingModalOpen}
        onClose={handleCloseModal}
        onLogout={handleModalLogout}
      />
    </>
  );
}
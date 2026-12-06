
import { useState } from "react";
import {
  Users,
  Clock3,
  ShieldCheck,
  Mail,
  Plus,
  Unlink,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import {
  useCompanyDashboard,
  useAddCompanyEmployee,
  useRemoveCompanyEmployee,
} from "../../hooks/company/useCompanyDashboard";

import { useThemeStore } from "../../store/useThemeStore";

function formatDate(date) {
  if (!date) return "غير محدد";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "غير محدد";

  return new Intl.DateTimeFormat("ar", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsed);
}

function formatHours(hours) {
  const value = Number(hours || 0);
  const whole = Math.floor(value);
  const minutes = Math.round((value - whole) * 60);

  return `${String(whole).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function getErrorMessage(error) {
  const message = error?.response?.data?.message;

  const messages = {
    "No registered user with this email":
      "لا يوجد حساب مسجل بهذا البريد الإلكتروني.",
    "This user is linked to another company":
      "هذا الموظف مرتبط بشركة أخرى.",
    "Employee limit reached (10)":
      "وصلت الشركة إلى الحد الأقصى للموظفين.",
    "Pay for the package before adding employees":
      "يرجى تفعيل الباقة قبل إضافة الموظفين.",
    "Company is not approved yet":
      "الشركة بانتظار موافقة الإدارة.",
    "Employee not found":
      "لم يتم العثور على الموظف.",
  };

  return (
    messages[message] ||
    message ||
    "حدث خطأ، يرجى المحاولة مرة أخرى."
  );
}

/* البطاقة الإحصائية */
function StatCard({ icon: Icon, label, value, detail, iconStyle }) {
  return (
    <div className="bg-surface-elevated rounded-[10px] border border-border-subtle shadow-sm p-4 sm:p-5 flex items-center justify-between min-h-[112px] transition-colors duration-300">
      <div className="flex flex-col gap-2 min-w-0">
        <span className="text-xs sm:text-sm text-text-muted font-medium">
          {label}
        </span>

        <strong className="text-[22px] sm:text-[24px] font-extrabold text-primary-blue">
          {value}
        </strong>

        {detail && (
          <span className="text-[11px] text-text-muted">
            {detail}
          </span>
        )}
      </div>

      <div
        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-[9px] flex items-center justify-center shrink-0 transition-colors duration-300 ${iconStyle}`}
      >
        <Icon size={22} />
      </div>
    </div>
  );
}

export default function CompanyDashboardPage() {
  // ربط الصفحة مباشرة بالثيم العام
  const theme = useThemeStore((state) => state.theme);
  const isDark = theme === "dark";

  // خلفية الصفحة تتغير مباشرة عند تبديل الثيم
  const pageBackground = isDark
    ? "bg-[#12121d]"
    : "bg-[#f3f8ff]";

  const [email, setEmail] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    data: company,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useCompanyDashboard();

  const addMutation = useAddCompanyEmployee();
  const removeMutation = useRemoveCompanyEmployee();

  const employees = company?.employees || [];

  const employeeCount = Number(
    company?.employeesCount ?? employees.length
  );

  const maxEmployees = Number(company?.maxEmployees ?? 0);

  const availableSeats = Math.max(
    0,
    maxEmployees - employeeCount
  );

  const packageActive = Boolean(company?.package?.active);
  const isApproved = company?.status === "APPROVED";

  const monthlyHours = Number(
    company?.monthlyHoursPerEmployee || 0
  );

  const totalMonthlyHours = monthlyHours * employeeCount;

  // ألوان الرسائل
  const errorStyle = isDark
    ? "bg-red-950/40 border-red-900 text-red-300"
    : "bg-red-50 border-red-200 text-red-700";

  const successStyle = isDark
    ? "bg-green-950/40 border-green-900 text-green-300"
    : "bg-green-50 border-green-200 text-green-700";

  const warningStyle = isDark
    ? "bg-amber-950/40 border-amber-900 text-amber-200"
    : "bg-amber-50 border-amber-200 text-amber-800";

  // إضافة موظف
  const handleAddEmployee = (event) => {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setErrorMessage("يرجى إدخال البريد الإلكتروني للموظف.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      setErrorMessage("يرجى إدخال بريد إلكتروني صحيح.");
      return;
    }

    if (availableSeats <= 0) {
      setErrorMessage("جميع مقاعد الموظفين مشغولة.");
      return;
    }

    if (!packageActive) {
      setErrorMessage("يرجى التأكد من أن باقة الشركة سارية.");
      return;
    }

    addMutation.mutate(cleanEmail, {
      onSuccess: () => {
        setEmail("");
        setSuccessMessage("تمت إضافة الموظف بنجاح.");
        refetch();
      },
      onError: (err) => {
        setErrorMessage(getErrorMessage(err));
      },
    });
  };

  // فك ارتباط موظف
  const handleRemoveEmployee = (employee) => {
    const confirmed = window.confirm(
      `هل أنت متأكدة من فك ارتباط الموظف ${employee.name || employee.email} بالشركة؟`
    );

    if (!confirmed) return;

    setErrorMessage("");
    setSuccessMessage("");

    removeMutation.mutate(employee.id, {
      onSuccess: () => {
        setSuccessMessage("تم فك ارتباط الموظف بنجاح.");
        refetch();
      },
      onError: (err) => {
        setErrorMessage(getErrorMessage(err));
      },
    });
  };

  // حالة التحميل
  if (isLoading) {
    return (
      <main
        dir="rtl"
        className={`min-h-screen ${pageBackground} py-8 transition-colors duration-300`}
      >
        <div className="skillink-container flex flex-col items-center justify-center gap-4 min-h-[350px]">
          <RefreshCw className="w-8 h-8 text-primary-blue animate-spin" />

          <p className="text-sm text-text-muted">
            جاري تحميل بيانات الشركة...
          </p>
        </div>
      </main>
    );
  }

  // حالة الخطأ
  if (isError) {
    return (
      <main
        dir="rtl"
        className={`min-h-screen ${pageBackground} py-8 transition-colors duration-300`}
      >
        <div className="skillink-container">
          <div className="bg-surface-elevated border border-border-subtle rounded-[10px] p-8 text-center flex flex-col items-center gap-4 transition-colors duration-300">
            <AlertCircle className="w-12 h-12 text-error" />

            <h2 className="font-heading text-xl font-bold text-primary-blue">
              تعذر تحميل بيانات الشركة
            </h2>

            <p className="text-sm text-text-muted">
              {getErrorMessage(error)}
            </p>

            <button
              onClick={() => refetch()}
              className="px-6 py-2.5 rounded-[9px] bg-primary-blue text-white font-bold text-sm hover:opacity-90 transition-colors"
            >
              إعادة المحاولة
            </button>
          </div>
        </div>
      </main>
    );
  }

  // الشركة قيد المراجعة
  if (!company || !isApproved) {
    return (
      <main
        dir="rtl"
        className={`min-h-screen ${pageBackground} py-8 transition-colors duration-300`}
      >
        <div className="skillink-container">
          <div className="bg-surface-elevated border border-border-subtle rounded-[10px] p-8 text-center transition-colors duration-300">
            <Clock3 className="w-12 h-12 text-golden-yellow mx-auto mb-4" />

            <h1 className="text-xl font-bold text-primary-blue mb-3">
              طلب الشركة قيد المراجعة
            </h1>

            <p className="text-sm text-text-muted">
              ستتمكنين من إدارة الشركة بعد اعتماد طلبك من إدارة SkillLink.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className={`min-h-screen ${pageBackground} py-7 sm:py-8 transition-colors duration-300`}
    >
      <div className="skillink-container flex flex-col gap-6">

        {/* عنوان الصفحة */}
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-text-muted mb-3">
              <span>الرئيسية</span>
              <span>/</span>
              <span>لوحة معلومات الشركة</span>
            </div>

            <h1 className="font-heading text-[22px] sm:text-[24px] font-extrabold text-primary-blue">
              إدارة باقة الشركة وموظفيها
            </h1>

            <p className="text-sm text-text-muted mt-2">
              مرحباً بك في لوحة إدارة شركة {company.name}
            </p>
          </div>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[9px] border border-border-subtle bg-surface-elevated text-primary-blue text-xs font-bold hover:bg-primary-blue/10 transition-colors disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={isFetching ? "animate-spin" : ""}
            />

            تحديث البيانات
          </button>
        </section>

        {/* البطاقات الإحصائية */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">

          <StatCard
            icon={Users}
            label="عدد الموظفين"
            value={`${employeeCount} / ${maxEmployees}`}
            detail={`${availableSeats} مقعد متاح`}
            iconStyle={
              isDark
                ? "bg-sky-900/40 text-sky-300"
                : "bg-sky-100 text-sky-700"
            }
          />

          <StatCard
            icon={Clock3}
            label="الساعات الشهرية لكل موظف"
            value={`${formatHours(monthlyHours)} ساعة`}
            detail={`إجمالي الساعات الممنوحة: ${formatHours(totalMonthlyHours)}`}
            iconStyle={
              isDark
                ? "bg-amber-900/40 text-amber-300"
                : "bg-[#f4f2e7] text-[#77776b]"
            }
          />

          <StatCard
            icon={ShieldCheck}
            label="حالة الباقة"
            value={packageActive ? "سارية" : "غير نشطة"}
            detail={
              company.package?.expiresAt
                ? `تنتهي في ${formatDate(company.package.expiresAt)}`
                : "لا يوجد تاريخ انتهاء"
            }
            iconStyle={
              isDark
                ? "bg-blue-900/50 text-blue-300"
                : "bg-[#102f80] text-white"
            }
          />

        </section>

        {/* الموظفون */}
        <section className="flex flex-col gap-4">

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-heading text-xl font-extrabold text-primary-blue">
                الموظفون
              </h2>

              <p className="text-xs text-text-muted mt-1">
                أضيفي موظفي شركتك المسجلين في SkillLink ليحصلوا على الساعات ومزايا العضوية.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full bg-golden-yellow text-[#24334b] px-4 py-2 text-xs font-bold">
              <Users size={15} />
              {availableSeats} مقعد متاح
            </span>
          </div>

          {/* إضافة موظف */}
          <div className="bg-surface-elevated border border-border-subtle rounded-[10px] p-4 sm:p-5 transition-colors duration-300">

            <form
              onSubmit={handleAddEmployee}
              className="flex flex-col gap-3"
            >
              <label
                htmlFor="employeeEmail"
                className="text-xs font-bold text-primary-blue"
              >
                البريد الإلكتروني للموظف
              </label>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Mail
                    size={17}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted"
                  />

                  <input
                    id="employeeEmail"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    disabled={
                      addMutation.isPending ||
                      availableSeats <= 0 ||
                      !packageActive
                    }
                    className="w-full h-11 rounded-[9px] border border-border-subtle bg-surface-elevated px-11 pl-4 text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-primary-blue transition-colors disabled:opacity-60"
                  />
                </div>

                <button
                  type="submit"
                  disabled={
                    addMutation.isPending ||
                    availableSeats <= 0 ||
                    !packageActive
                  }
                  className="h-11 px-6 rounded-[9px] bg-primary-blue text-white font-bold text-sm inline-flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Plus size={18} />

                  {addMutation.isPending
                    ? "جاري الإضافة..."
                    : "إضافة موظف"}
                </button>
              </div>

              <p className="text-[11px] text-text-muted">
                يجب أن يكون الموظف مسجلاً مسبقاً في SkillLink وغير مرتبط بشركة أخرى.
              </p>
            </form>

            {/* رسائل الخطأ والنجاح */}
            {errorMessage && (
              <div
                role="alert"
                className={`mt-4 rounded-[9px] border p-3 text-xs flex items-center gap-2 transition-colors ${errorStyle}`}
              >
                <AlertCircle size={17} />
                {errorMessage}
              </div>
            )}

            {successMessage && (
              <div
                role="status"
                className={`mt-4 rounded-[9px] border p-3 text-xs flex items-center gap-2 transition-colors ${successStyle}`}
              >
                <CheckCircle2 size={17} />
                {successMessage}
              </div>
            )}

            {!packageActive && (
              <p className={`mt-4 text-xs p-3 rounded-[9px] border ${warningStyle}`}>
                لا يمكن إضافة موظفين قبل تفعيل باقة الشركة.
              </p>
            )}

            {availableSeats <= 0 && (
              <p className={`mt-4 text-xs p-3 rounded-[9px] border ${warningStyle}`}>
                جميع المقاعد المتاحة مشغولة. لا يمكن إضافة موظف جديد حالياً.
              </p>
            )}

          </div>

          {/* جدول الموظفين */}
          <div className="bg-surface-elevated border border-border-subtle rounded-[10px] overflow-hidden transition-colors duration-300">

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-right">
                <thead>
                  <tr className="bg-surface border-b border-border-subtle">
                    <th className="px-5 py-3.5 text-xs font-bold text-text-secondary">
                      الموظف
                    </th>

                    <th className="px-5 py-3.5 text-xs font-bold text-text-secondary">
                      الحالة
                    </th>

                    <th className="px-5 py-3.5 text-xs font-bold text-text-secondary">
                      الإجراء
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {employees.length === 0 ? (
                    <tr>
                      <td
                        colSpan="3"
                        className="text-center py-12 text-sm text-text-muted"
                      >
                        لا يوجد موظفون مرتبطون بالشركة حالياً.
                      </td>
                    </tr>
                  ) : (
                    employees.map((employee) => (
                      <tr
                        key={employee.id}
                        className="border-b border-border-subtle last:border-0 hover:bg-surface transition-colors duration-200"
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary-blue/10 text-primary-blue flex items-center justify-center font-bold">
                              {(employee.name || employee.email || "?")
                                .charAt(0)
                                .toUpperCase()}
                            </div>

                            <div className="flex flex-col gap-1">
                              <span className="text-sm font-bold text-text-primary">
                                {employee.name || "موظف"}
                              </span>

                              <span className="text-[11px] text-text-muted">
                                {employee.email}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold ${
                              employee.isActive
                                ? isDark
                                  ? "bg-sky-900/40 text-sky-300"
                                  : "bg-sky-100 text-sky-700"
                                : isDark
                                  ? "bg-gray-700 text-gray-300"
                                  : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                employee.isActive
                                  ? "bg-sky-500"
                                  : "bg-gray-400"
                              }`}
                            />

                            {employee.isActive ? "فعال" : "غير فعال"}
                          </span>
                        </td>

                        <td className="px-5 py-3.5">
                          <button
                            type="button"
                            onClick={() =>
                              handleRemoveEmployee(employee)
                            }
                            disabled={removeMutation.isPending}
                            className={`inline-flex items-center gap-2 rounded-lg border border-border-subtle px-3 py-2 text-[11px] font-bold text-text-secondary transition-colors disabled:opacity-50 ${
                              isDark
                                ? "hover:text-red-300 hover:border-red-900 hover:bg-red-950/40"
                                : "hover:text-error hover:border-red-200 hover:bg-red-50"
                            }`}
                          >
                            <Unlink size={14} />
                            فك الارتباط
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* ملخص الموظفين */}
            <div className="px-5 py-3.5 bg-surface border-t border-border-subtle flex flex-wrap items-center justify-between gap-2 transition-colors duration-300">
              <span className="text-xs text-text-muted">
                إجمالي الموظفين: {employeeCount}
              </span>

              <span className="text-xs font-bold text-primary-blue">
                الحد الأقصى: {maxEmployees}
              </span>
            </div>

          </div>
        </section>
      </div>
    </main>
  );
}

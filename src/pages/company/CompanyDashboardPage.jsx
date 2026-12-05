
import { useState } from "react";
import {
  Users,
  Clock3,
  ShieldCheck,
  Mail,
  Plus,
  Unlink,
  Building2,
  CalendarDays,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import {
  useCompanyDashboard,
  useAddCompanyEmployee,
  useRemoveCompanyEmployee,
} from "../../hooks/company/useCompanyDashboard";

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

function StatCard({ icon: Icon, label, value, detail, iconStyle }) {
  return (
    <div className="bg-surface-elevated rounded-xl border border-border-subtle shadow-sm p-5 sm:p-6 flex items-center justify-between min-h-[135px]">
      <div className="flex flex-col gap-2 min-w-0">
        <span className="text-xs sm:text-sm text-text-muted font-medium">
          {label}
        </span>

        <strong className="text-2xl sm:text-3xl font-extrabold text-primary-blue">
          {value}
        </strong>

        {detail && (
          <span className="text-[11px] text-text-muted">
            {detail}
          </span>
        )}
      </div>

      <div
        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 ${iconStyle}`}
      >
        <Icon size={22} />
      </div>
    </div>
  );
}

export default function CompanyDashboardPage() {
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

  if (isLoading) {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-bg-neutral py-12"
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

  if (isError) {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-bg-neutral py-12"
      >
        <div className="skillink-container">
          <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-8 text-center flex flex-col items-center gap-4">
            <AlertCircle className="w-12 h-12 text-error" />

            <h2 className="font-heading text-xl font-bold text-primary-blue">
              تعذر تحميل بيانات الشركة
            </h2>

            <p className="text-sm text-text-muted">
              {getErrorMessage(error)}
            </p>

            <button
              onClick={() => refetch()}
              className="px-6 py-2.5 rounded-xl bg-primary-blue text-white font-bold text-sm hover:opacity-90"
            >
              إعادة المحاولة
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (!company || !isApproved) {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-bg-neutral py-12"
      >
        <div className="skillink-container">
          <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-8 text-center">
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
      className="min-h-screen bg-bg-neutral py-8 sm:py-10"
    >
      <div className="skillink-container flex flex-col gap-8">

        {/* عنوان الصفحة */}
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-text-muted mb-3">
              <span>الرئيسية</span>
              <span>/</span>
              <span>لوحة معلومات الشركة</span>
            </div>

            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-primary-blue">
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
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border-subtle bg-surface-elevated text-primary-blue text-xs font-bold hover:bg-primary-blue/5 transition-colors disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={isFetching ? "animate-spin" : ""}
            />
            تحديث البيانات
          </button>
        </section>

        {/* البطاقات الإحصائية */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">

          <StatCard
            icon={Users}
            label="عدد الموظفين"
            value={`${employeeCount} / ${maxEmployees}`}
            detail={`${availableSeats} مقعد متاح`}
            iconStyle="bg-sky-100 text-sky-600"
          />

          <StatCard
            icon={Clock3}
            label="الساعات الشهرية لكل موظف"
            value={`${formatHours(monthlyHours)} ساعة`}
            detail={`إجمالي الساعات الممنوحة: ${formatHours(totalMonthlyHours)}`}
            iconStyle="bg-amber-50 text-amber-700"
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
            iconStyle="bg-blue-100 text-primary-blue"
          />
        </section>

        {/* حالة الاشتراك */}
        <section className="bg-surface-elevated border border-border-subtle rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-primary-blue/10 text-primary-blue flex items-center justify-center">
              <Building2 size={22} />
            </div>

            <div>
              <h2 className="font-bold text-primary-blue">
                {company.name}
              </h2>

              <p className="text-xs text-text-muted mt-1">
                {packageActive
                  ? "اشتراك الشركة نشط"
                  : "اشتراك الشركة غير نشط"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-text-muted">
            <CalendarDays size={16} />

            <span>
              تاريخ انتهاء الباقة:
              {" "}
              {formatDate(company.package?.expiresAt)}
            </span>
          </div>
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

            <span className="inline-flex items-center gap-2 rounded-full bg-golden-yellow/20 text-primary-blue px-4 py-2 text-xs font-bold">
              <Users size={15} />
              {availableSeats} مقعد متاح
            </span>
          </div>

          {/* إضافة موظف */}
          <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-5 sm:p-6">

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
                    className="w-full h-11 rounded-xl border border-border-subtle bg-surface px-11 pl-4 text-sm text-text-primary outline-none focus:border-primary-blue transition-colors disabled:opacity-60"
                  />
                </div>

                <button
                  type="submit"
                  disabled={
                    addMutation.isPending ||
                    availableSeats <= 0 ||
                    !packageActive
                  }
                  className="h-11 px-6 rounded-xl bg-primary-blue text-white font-bold text-sm inline-flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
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

            {errorMessage && (
              <div
                role="alert"
                className="mt-4 rounded-xl bg-red-50 border border-red-200 text-red-700 p-3 text-xs flex items-center gap-2"
              >
                <AlertCircle size={17} />
                {errorMessage}
              </div>
            )}

            {successMessage && (
              <div
                role="status"
                className="mt-4 rounded-xl bg-green-50 border border-green-200 text-green-700 p-3 text-xs flex items-center gap-2"
              >
                <CheckCircle2 size={17} />
                {successMessage}
              </div>
            )}

            {!packageActive && (
              <p className="mt-4 text-xs text-amber-700 bg-amber-50 p-3 rounded-xl">
                لا يمكن إضافة موظفين قبل تفعيل باقة الشركة.
              </p>
            )}

            {availableSeats <= 0 && (
              <p className="mt-4 text-xs text-amber-700 bg-amber-50 p-3 rounded-xl">
                جميع المقاعد المتاحة مشغولة. لا يمكن إضافة موظف جديد حالياً.
              </p>
            )}
          </div>

          {/* جدول الموظفين */}
          <div className="bg-surface-elevated border border-border-subtle rounded-2xl overflow-hidden">

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-right">
                <thead>
                  <tr className="bg-surface border-b border-border-subtle">
                    <th className="px-5 py-4 text-xs font-bold text-text-muted">
                      الموظف
                    </th>

                    <th className="px-5 py-4 text-xs font-bold text-text-muted">
                      الحالة
                    </th>

                    <th className="px-5 py-4 text-xs font-bold text-text-muted">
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
                        className="border-b border-border-subtle last:border-0 hover:bg-surface/60 transition-colors"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary-blue/10 text-primary-blue flex items-center justify-center font-bold">
                              {(employee.name || employee.email || "?")
                                .charAt(0)
                                .toUpperCase()}
                            </div>

                            <div className="flex flex-col gap-1">
                              <span className="text-sm font-bold text-primary-blue">
                                {employee.name || "موظف"}
                              </span>

                              <span className="text-[11px] text-text-muted">
                                {employee.email}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold ${
                              employee.isActive
                                ? "bg-sky-100 text-sky-700"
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

                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() =>
                              handleRemoveEmployee(employee)
                            }
                            disabled={removeMutation.isPending}
                            className="inline-flex items-center gap-2 rounded-lg border border-border-subtle px-3 py-2 text-[11px] font-bold text-text-secondary hover:text-error hover:border-red-200 hover:bg-red-50 transition-colors disabled:opacity-50"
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

            <div className="px-5 py-4 bg-surface border-t border-border-subtle flex flex-wrap items-center justify-between gap-2">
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

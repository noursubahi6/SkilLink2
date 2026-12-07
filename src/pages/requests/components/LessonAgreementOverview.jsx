import { Link } from "react-router-dom";
import { Check, Circle, ClipboardCheck } from "lucide-react";

const formatLessonDate = (value) => {
  if (!value) return "لم يُحدد الموعد";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "لم يُحدد الموعد";
  return date.toLocaleString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function LessonAgreementOverview({ agreement, partnerName, skillName }) {
  const status = String(agreement?.status || "ACTIVE").toUpperCase();
  const lessonAt =
    agreement?.lessonAt ||
    agreement?.offer?.lessonAt ||
    agreement?.request?.lessonAt ||
    agreement?.request?.offer?.lessonAt;

  const hours = Number(agreement?.hours ?? agreement?.offer?.hours ?? 0);
  const sessionType =
    agreement?.sessionType ||
    agreement?.offer?.sessionType ||
    agreement?.request?.sessionType ||
    "ONLINE";
  const sessionLabel = sessionType === "IN_PERSON" ? "شخصياً (In Person)" : "عبر الإنترنت (Online)";
  const agreementNumber = agreement?.id ?? agreement?.agreementId ?? "—";
  const description = agreement?.description || agreement?.request?.description || "";

  const lessonDateConfirmed = Boolean(
    agreement?.lessonDateConfirmedAt || agreement?.lessonConfirmedAt || agreement?.dateConfirmedAt
  );
  const attendanceConfirmed = Boolean(
    agreement?.attendanceConfirmedAt || agreement?.studentAttendanceConfirmedAt
  );
  const isCompleted = status === "COMPLETED";
  const activeStep = isCompleted ? 4 : attendanceConfirmed ? 4 : lessonDateConfirmed ? 3 : 2;

  const topTabs = [
    { id: 1, label: "1. قبل موعد الدرس", active: !isCompleted && activeStep <= 2 },
    { id: 2, label: "2. بعد الموعد وتأكيد حضور الدرس", active: !isCompleted && activeStep === 3 },
    { id: 3, label: "3. تأكيد حضور الطالب", active: isCompleted || activeStep >= 4 },
  ];

  const steps = [
    { title: "قبول العرض وتحديد الموعد", detail: "تم إنشاء الاتفاقية وقبول العرض" },
    { title: "تأكيد مقدم الدرس (أنت الجهة المستفيدة)", detail: "بانتظار تأكيد موعد الدرس" },
    { title: "تأكيد حضور الطالب", detail: "يتم تأكيد الحضور بعد موعد الدرس" },
    { title: "تحرير الساعات والتقييم", detail: "تُحرر الساعات بعد اكتمال التأكيد" },
  ];

  return (
    <main dir="rtl" className="min-h-screen bg-surface pb-16 transition-colors duration-200">
      <div className="skillink-container flex flex-col gap-5 sm:gap-6 pt-6">
        <nav className="font-sans text-xs text-text-muted flex flex-wrap items-center gap-1.5" aria-label="مسار الصفحة">
          <Link to="/requests" className="hover:text-primary-blue">الطلبات</Link>
          <span>/</span>
          <span>الاتفاقيات</span>
          <span>/</span>
          <strong className="text-primary-blue">اتفاقية درس #{agreementNumber}</strong>
        </nav>

        <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div>
            <h1 className="m-0 font-heading text-2xl sm:text-3xl font-extrabold text-primary-blue">
              تفاصيل اتفاقية الدرس
            </h1>
            <p className="mt-1.5 mb-0 font-sans text-xs sm:text-sm text-text-secondary">
              اتفاقية الدرس مع {partnerName || "عضو مهارة"}
            </p>
          </div>
          <span className="w-fit rounded-full bg-golden-yellow px-4 py-1.5 font-sans text-xs font-bold text-[#0B2D7A] shrink-0">
            {isCompleted ? "مكتملة" : "مجدول — قبل الموعد"}
          </span>
        </header>

        {/* شريط المراحل العلوي مثل الصورة 4 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-2xl border border-border-subtle bg-surface-elevated p-1.5 shadow-2xs">
          {topTabs.map((tab) => (
            <div
              key={tab.id}
              className={`rounded-xl px-3.5 py-2.5 text-center font-sans text-xs font-bold transition ${
                tab.active
                  ? "bg-primary-blue text-white shadow-2xs"
                  : "text-text-muted bg-transparent"
              }`}
            >
              {tab.label}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* العمود الجانبي: مراحل اتفاقية الدرس */}
          <aside className="lg:col-span-4 order-2 lg:order-1 rounded-[20px] border border-border-subtle bg-surface-elevated p-5 sm:p-6 shadow-2xs">
            <h2 className="m-0 mb-5 font-heading text-base font-bold text-primary-blue">مراحل اتفاقية الدرس</h2>
            <ol className="m-0 p-0 list-none flex flex-col gap-5">
              {steps.map((step, index) => {
                const number = index + 1;
                const done = number < activeStep || (isCompleted && number === 4);
                const current = number === activeStep && !isCompleted;
                return (
                  <li key={step.title} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        done
                          ? "bg-primary-blue text-white"
                          : current
                            ? "bg-golden-yellow text-[#0B2D7A]"
                            : "bg-surface border border-border-subtle text-text-muted"
                      }`}
                    >
                      {done ? <Check className="h-4 w-4 stroke-[3]" /> : number}
                    </span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <strong
                        className={`font-sans text-xs leading-5 ${
                          done || current ? "text-primary-blue" : "text-text-muted"
                        }`}
                      >
                        {step.title}
                      </strong>
                      <span className="font-sans text-[10px] leading-5 text-text-muted">{step.detail}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </aside>

          {/* العمود الرئيسي */}
          <section className="lg:col-span-8 order-1 lg:order-2 flex flex-col gap-5">
            <div className="rounded-[20px] border border-border-subtle bg-surface-elevated p-5 sm:p-6 shadow-2xs">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="block font-sans text-[11px] text-text-muted">
                    التعرّف على الموعد — أساسيات الاتفاقات
                  </span>
                  <h2 className="mt-1 m-0 font-heading text-base sm:text-lg font-bold text-primary-blue">
                    {skillName || "اتفاقية درس"}
                  </h2>
                </div>
                <span className="rounded-full bg-surface border border-border-subtle px-3 py-1 font-sans text-[10px] font-bold text-text-secondary">
                  نوع الاتفاقية: درس (Lesson)
                </span>
              </div>

              {description && (
                <p className="mb-4 mt-0 font-sans text-xs text-text-secondary leading-relaxed">
                  {description}
                </p>
              )}

              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-4 rounded-2xl border border-border-subtle bg-surface p-4">
                <div className="flex flex-col gap-1.5">
                  <span className="font-sans text-[10px] text-text-muted">الساعات المتفق عليها</span>
                  <strong className="font-heading text-sm text-primary-blue">{hours} ساعة</strong>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-sans text-[10px] text-text-muted">موعد الدرس</span>
                  <strong className="font-heading text-xs sm:text-sm text-primary-blue">
                    {formatLessonDate(lessonAt)}
                  </strong>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-sans text-[10px] text-text-muted">نوع الجلسة</span>
                  <strong className="font-heading text-xs sm:text-sm text-primary-blue">{sessionLabel}</strong>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-sans text-[10px] text-text-muted">الطالب / المستفيد</span>
                  <strong className="font-heading text-xs sm:text-sm text-primary-blue">
                    {partnerName || "عضو مهارة"}
                  </strong>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-[20px] border border-border-subtle bg-surface-elevated p-5 sm:p-6 shadow-2xs">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-blue/10 text-primary-blue">
                  <ClipboardCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="m-0 font-heading text-sm font-bold text-primary-blue">
                    {isCompleted ? "اكتملت اتفاقية الدرس" : "بانتظار حلول موعد الجلسة"}
                  </h3>
                  <p className="mt-1 mb-0 max-w-xl font-sans text-[11px] leading-6 text-text-secondary">
                    {isCompleted
                      ? "تم تسجيل اكتمال اتفاقية الدرس وتحرير الساعات."
                      : "لا يمكن تفعيل زر «تمت الجلسة» قبل حلول موعد الدرس المحدد. لا يتطلب الدرس رفع أي ملفات."}
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={!isCompleted}
                className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 font-sans text-xs font-bold transition ${
                  isCompleted
                    ? "bg-primary-blue text-white cursor-pointer"
                    : "bg-surface border border-border-subtle text-text-muted cursor-not-allowed opacity-75"
                }`}
              >
                {isCompleted ? <Check className="h-4 w-4" /> : <Circle className="h-3 w-3" />}
                <span>{isCompleted ? "تمت الجلسة" : "تمت الجلسة"}</span>
              </button>
            </div>

            <Link
              to="/requests"
              className="self-start font-sans text-xs font-bold text-primary-blue hover:underline"
            >
              العودة إلى الطلبات والعروض
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
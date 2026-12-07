import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, FileUp, CheckCircle2 } from "lucide-react";
import DeliverServiceModal from "./DeliverServiceModal";

export default function ServiceAgreementOverview({ agreement, partnerName, skillName }) {
  const [isDeliverModalOpen, setIsDeliverModalOpen] = useState(false);

  const status = String(agreement?.status || "ACTIVE").toUpperCase();
  const isDelivered = status === "DELIVERED";
  const isCompleted = status === "COMPLETED";

  const hours = Number(agreement?.hours ?? agreement?.offer?.hours ?? 0);
  const deliveryDays = Number(
    agreement?.deliveryDays ??
      agreement?.offer?.deliveryDays ??
      agreement?.request?.deliveryDays ??
      4
  );
  const sessionType =
    agreement?.sessionType ||
    agreement?.offer?.sessionType ||
    agreement?.request?.sessionType ||
    "ONLINE";
  const methodLabel = sessionType === "IN_PERSON" ? "شخصياً (In Person)" : "Online";
  const agreementNumber = agreement?.id ?? agreement?.agreementId ?? "—";
  const description =
    agreement?.description ||
    agreement?.request?.description ||
    "تنفيذ وتسليم الخدمة المتفق عليها وفق المتطلبات المحددة بين الطرفين.";

  const activeTopStage = isCompleted ? 3 : isDelivered ? 2 : 1;

  const topStages = [
    { id: 1, label: "1. قيد التنفيذ (تسليم الخدمة)" },
    { id: 2, label: "2. تم التسليم (تأكيد الاستلام)" },
    { id: 3, label: "3. مكتملة (تحرير الساعات)" },
  ];

  const sideSteps = [
    {
      id: 1,
      title: "قبول العرض وحجز الساعات",
      detail: "تمت الموافقة على العرض وحجز الساعات",
      done: true,
      current: false,
    },
    {
      id: 2,
      title: "تنفيذ العمل وتسليم الخدمة",
      detail: isDelivered || isCompleted ? "تم رفع وتسليم ملف الخدمة" : "بانتظار رفع وتسليم المخرجات",
      done: isDelivered || isCompleted,
      current: !isDelivered && !isCompleted,
    },
    {
      id: 3,
      title: "تأكيد الاستلام من المستفيد",
      detail: isCompleted ? "تم تأكيد الاستلام" : "بانتظار مراجعة وتأكيد المستفيد",
      done: isCompleted,
      current: isDelivered && !isCompleted,
    },
    {
      id: 4,
      title: "تحرير الساعات والتقييم",
      detail: isCompleted ? "تم تحويل الساعات للرصيد" : "تُحرر الساعات بعد تأكيد الاستلام",
      done: isCompleted,
      current: false,
    },
  ];

  const statusBadgeText = isCompleted
    ? "مكتملة — تم تحرير الساعات"
    : isDelivered
      ? "تم التسليم — بانتظار التأكيد"
      : "قيد التنفيذ — تسليم الخدمة";

  return (
    <main dir="rtl" className="min-h-screen bg-surface pb-16 transition-colors duration-200">
      <div className="skillink-container flex flex-col gap-5 sm:gap-6 pt-6">
        <nav
          className="font-sans text-xs text-text-muted flex flex-wrap items-center gap-1.5"
          aria-label="مسار الصفحة"
        >
          <Link to="/requests" className="hover:text-primary-blue">
            الاتفاقيات
          </Link>
          <span>/</span>
          <span>اتفاقية خدمة #{agreementNumber}</span>
        </nav>

        <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div>
            <h1 className="m-0 font-heading text-2xl sm:text-3xl font-extrabold text-primary-blue">
              تفاصيل اتفاقية الخدمة
            </h1>
            <p className="mt-1.5 mb-0 font-sans text-xs sm:text-sm text-text-secondary">
              اتفاقية خدمة مع {partnerName || "عضو مهارة"} • رقم الاتفاقية #{agreementNumber}
            </p>
          </div>

          <span className="w-fit rounded-full bg-golden-yellow px-4 py-1.5 font-sans text-xs font-bold text-[#0B2D7A] shrink-0">
            {statusBadgeText}
          </span>
        </header>

        {/* شريط المراحل العلوي مثل الصورة 3 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-2xl border border-border-subtle bg-surface-elevated p-1.5 shadow-2xs">
          {topStages.map((stage) => {
            const isCurrent = activeTopStage === stage.id;
            return (
              <div
                key={stage.id}
                className={`rounded-xl px-3.5 py-2.5 text-center font-sans text-xs font-bold transition ${
                  isCurrent
                    ? "bg-primary-blue text-white shadow-2xs"
                    : "text-text-muted bg-transparent"
                }`}
              >
                {stage.label}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* العمود الجانبي: مراحل اتفاقية الخدمة */}
          <aside className="lg:col-span-4 order-2 lg:order-1 rounded-[20px] border border-border-subtle bg-surface-elevated p-5 sm:p-6 shadow-2xs">
            <h2 className="m-0 mb-5 font-heading text-base font-bold text-primary-blue">
              مراحل اتفاقية الخدمة
            </h2>
            <ol className="m-0 p-0 list-none flex flex-col gap-5">
              {sideSteps.map((step) => (
                <li key={step.id} className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      step.done
                        ? "bg-primary-blue text-white"
                        : step.current
                          ? "bg-golden-yellow text-[#0B2D7A]"
                          : "bg-surface border border-border-subtle text-text-muted"
                    }`}
                  >
                    {step.done ? <Check className="h-4 w-4 stroke-[3]" /> : step.id}
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <strong
                      className={`font-sans text-xs leading-5 ${
                        step.done || step.current ? "text-primary-blue" : "text-text-muted"
                      }`}
                    >
                      {step.title}
                    </strong>
                    <span className="font-sans text-[10px] leading-5 text-text-muted">{step.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </aside>

          {/* العمود الرئيسي */}
          <section className="lg:col-span-8 order-1 lg:order-2 flex flex-col gap-5">
            {/* بطاقة تفاصيل الخدمة */}
            <div className="rounded-[20px] border border-border-subtle bg-surface-elevated p-5 sm:p-6 shadow-2xs">
              <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                <h2 className="m-0 font-heading text-base sm:text-lg font-bold text-primary-blue">
                  {skillName}
                </h2>
                <span className="rounded-full bg-surface border border-border-subtle px-3 py-1 font-sans text-[10px] font-bold text-text-secondary">
                  نوع الاتفاقية: خدمة (Service)
                </span>
              </div>

              <p className="mt-0 mb-5 font-sans text-xs sm:text-sm text-text-secondary leading-relaxed">
                {description}
              </p>

              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-4 border-t border-border-subtle pt-4">
                <div className="flex flex-col gap-1">
                  <span className="font-sans text-[10px] text-text-muted">الساعات المتفق عليها</span>
                  <strong className="font-heading text-sm text-primary-blue">{hours} ساعات</strong>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-sans text-[10px] text-text-muted">مدة التنفيذ</span>
                  <strong className="font-heading text-sm text-primary-blue">{deliveryDays} أيام</strong>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-sans text-[10px] text-text-muted">طريقة التنفيذ</span>
                  <strong className="font-heading text-sm text-primary-blue">{methodLabel}</strong>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-sans text-[10px] text-text-muted">المستفيد</span>
                  <strong className="font-heading text-sm text-primary-blue">
                    {partnerName || "عضو مهارة"}
                  </strong>
                </div>
              </div>
            </div>

            {/* بطاقة المخرجات وتسليم الخدمة */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-[20px] border border-border-subtle bg-surface-elevated p-5 sm:p-6 shadow-2xs">
              <div className="flex flex-col gap-1.5">
                <h3 className="m-0 font-heading text-sm sm:text-base font-bold text-primary-blue">
                  المخرجات وتسليم الخدمة
                </h3>
                <p className="m-0 max-w-xl font-sans text-xs leading-6 text-text-secondary">
                  المخرجات المطلوبة: إرفاق ملف التسليم النهائي للاتفاقية مع إمكانية إضافة ملاحظة توضيحية قبل التأكيد.
                </p>
              </div>

              <div className="shrink-0">
                {isCompleted ? (
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-success/15 px-4 py-3 font-sans text-xs font-bold text-success">
                    <CheckCircle2 className="h-4 w-4" />
                    تم التسليم والاعتماد
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsDeliverModalOpen(true)}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-primary-blue px-5 py-3 font-sans text-xs sm:text-sm font-bold text-white transition hover:opacity-90 cursor-pointer"
                  >
                    <FileUp className="h-4 w-4" />
                    <span>{isDelivered ? "إعادة تسليم الخدمة" : "تسليم الخدمة"}</span>
                  </button>
                )}
              </div>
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

      <DeliverServiceModal
        isOpen={isDeliverModalOpen}
        onClose={() => setIsDeliverModalOpen(false)}
        agreementId={agreementNumber}
        skillName={skillName}
      />
    </main>
  );
}
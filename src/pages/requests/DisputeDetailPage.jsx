import { useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { Flag, CornerUpLeft, ShieldCheck, ArrowLeftRight } from "lucide-react";
import { useAuthStore } from "../../store/useAuthStore";
import { useAgreementDetail } from "../../hooks/agreements/useAgreements";
import {
  useDisputeDetails,
  useCreateDispute,
  useReplyToDispute,
} from "../../hooks/disputes/useDisputes";
import Button from "../../components/ui/Button";

const formatArabicDateTime = (rawDate) => {
  if (!rawDate) return "";
  const d = new Date(rawDate);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatHoursClock = (val) => {
  const num = Number(val) || 0;
  const hrs = Math.floor(num);
  const mins = Math.round((num - hrs) * 60);
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
};

export default function DisputeDetailPage() {
  const { disputeId } = useParams();
  const [searchParams] = useSearchParams();
  const agreementIdFromQuery = searchParams.get("agreementId");

  const currentUser = useAuthStore((s) => s.user);
  const [reasonText, setReasonText] = useState("");
  const [replyText, setReplyText] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const { data: dispute, isLoading: isLoadingDispute } = useDisputeDetails({
    disputeId,
    agreementId: agreementIdFromQuery,
  });

  const resolvedAgreementId =
    dispute?.agreementId || dispute?.agreement?.id || agreementIdFromQuery;

  const { data: agreement, isLoading: isLoadingAgreement } =
    useAgreementDetail(resolvedAgreementId);

  const createDisputeMutation = useCreateDispute();
  const replyMutation = useReplyToDispute();

  if (isLoadingDispute || isLoadingAgreement) {
    return (
      <main dir="rtl" className="bg-[#faf8f2] min-h-screen flex items-center justify-center py-16">
        <p className="font-sans text-sm text-text-secondary">جاري تحميل بيانات النزاع...</p>
      </main>
    );
  }

  const ag = dispute?.agreement || agreement || {};
  const student = ag.student || ag.requester || {};
  const provider = ag.provider || ag.receiver || {};

  const studentName = student.name || "مقدم الطلب";
  const providerName = provider.name || "مقدم الخدمة";
  const skillTitle =
    ag.skill?.description ||
    ag.skill?.category?.name ||
    ag.request?.skill?.description ||
    "مهارة متبادلة";

  const deliveryDateStr = ag.deliveryDate
    ? new Date(ag.deliveryDate).toLocaleDateString("ar-EG", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "غير محدد";

  const totalHours = Number(ag.hours ?? 0);
  const providerHours =
    dispute?.providerHours !== undefined ? Number(dispute.providerHours) : totalHours / 2;
  const studentHours =
    dispute?.studentHours !== undefined ? Number(dispute.studentHours) : totalHours / 2;
  const providerSharePercent =
    totalHours > 0 ? Math.min(100, Math.round((providerHours / totalHours) * 100)) : 50;

  const isCurrentUserProvider =
    currentUser?.id && String(ag.providerId || provider.id) === String(currentUser.id);

  const statusUpper = (dispute?.status || "").toUpperCase();
  const isResolved = statusUpper === "RESOLVED" || Boolean(dispute?.resolution || dispute?.adminDecision);
  const statusLabel = isResolved
    ? "تم الفصل"
    : dispute
    ? "قيد المراجعة"
    : "تقديم اعتراض";

  const handleCreateDispute = (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (!reasonText.trim()) {
      setErrorMsg("يرجى كتابة سبب الاعتراض بوضوح.");
      return;
    }
    createDisputeMutation.mutate(
      { agreementId: resolvedAgreementId, reason: reasonText.trim() },
      {
        onSuccess: () => setReasonText(""),
        onError: (err) => {
          const msg = err?.response?.data?.message || "تعذر إرسال الاعتراض.";
          setErrorMsg(Array.isArray(msg) ? msg.join(" • ") : msg);
        },
      }
    );
  };

  const handleReplySubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (!replyText.trim()) {
      setErrorMsg("يرجى كتابة ردك على الاعتراض.");
      return;
    }
    replyMutation.mutate(
      { disputeId: dispute.id, reply: replyText.trim() },
      {
        onSuccess: () => setReplyText(""),
        onError: (err) => {
          const msg = err?.response?.data?.message || "تعذر إرسال الرد.";
          setErrorMsg(Array.isArray(msg) ? msg.join(" • ") : msg);
        },
      }
    );
  };

  return (
    <main dir="rtl" className="bg-[#faf8f2] min-h-screen pb-16">
      <div className="skillink-container pt-6 flex flex-col gap-6">
        {/* مسار التنقل */}
        <nav aria-label="مسار الصفحة" className="font-sans text-xs text-text-muted">
          <Link to="/requests" className="hover:text-primary-blue">طلباتي</Link>
          <span className="mx-1.5">‹</span>
          <span>الاتفاقيات</span>
          <span className="mx-1.5">‹</span>
          {resolvedAgreementId && (
            <>
              <Link to={`/agreements/${resolvedAgreementId}`} className="hover:text-primary-blue">
                تفاصيل الاتفاقية
              </Link>
              <span className="mx-1.5">‹</span>
            </>
          )}
          <span className="font-bold text-primary-blue">النزاع</span>
        </nav>

        {/* ترويسة الصفحة */}
        <section className="flex flex-col gap-1.5">
          <div className="flex items-center gap-3">
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-primary-blue m-0">
              النزاع
            </h1>
            <span className="px-3 py-1 rounded-full bg-sky-100 text-primary-blue font-sans text-xs font-bold">
              {statusLabel}
            </span>
          </div>
          <p className="font-sans text-xs sm:text-sm text-text-secondary m-0">
            نزاع على الاتفاقية #{resolvedAgreementId} • {skillTitle}
          </p>
        </section>

        {/* الشبكة الرئيسية */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* العمود الأيمن: مسار النزاع (8 أعمدة) */}
          <div className="lg:col-span-8 bg-surface-elevated border border-border-subtle rounded-[20px] p-6 sm:p-8 flex flex-col gap-7 shadow-2xs">
            <h2 className="font-heading text-lg font-bold text-primary-blue m-0">
              مسار النزاع
            </h2>

            {/* إذا لم يُنشأ النزاع بعد: نموذج فتح اعتراض جديد */}
            {!dispute ? (
              <form onSubmit={handleCreateDispute} className="flex flex-col gap-4">
                <p className="font-sans text-xs text-text-secondary m-0 leading-relaxed">
                  اشرح سبب اعتراضك على التسليم بوضوح. ستبقى الساعات محجوزة حتى يرد مقدم الخدمة وتصدر الإدارة قرارها النهائي.
                </p>
                <textarea
                  rows={5}
                  value={reasonText}
                  onChange={(e) => setReasonText(e.target.value)}
                  placeholder="اكتب تفاصيل اعتراضك هنا..."
                  className="w-full p-4 rounded-xl border border-border-subtle bg-surface font-sans text-xs sm:text-sm text-text-primary focus:outline-none focus:border-primary-blue resize-none"
                />
                {errorMsg && (
                  <p className="font-sans text-xs text-error m-0">{errorMsg}</p>
                )}
                <div className="flex justify-end">
                  <Button
                    type="submit"
                    size="md"
                    disabled={createDisputeMutation.isPending}
                    className="!rounded-xl !bg-primary-blue !text-white px-6"
                  >
                    {createDisputeMutation.isPending ? "جاري إرسال الاعتراض..." : "إرسال الاعتراض"}
                  </Button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col gap-7">
                {/* المرحلة 1: اعتراض مقدم الطلب */}
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-9 h-9 rounded-full bg-primary-blue text-white flex items-center justify-center shrink-0">
                      <Flag className="w-4 h-4" />
                    </div>
                    <div className="w-0.5 flex-1 bg-border-subtle mt-2" />
                  </div>

                  <div className="flex-1 flex flex-col gap-3 pb-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="block font-sans text-[11px] text-text-muted">المرحلة 1 من 3</span>
                        <h3 className="font-heading text-base font-bold text-primary-blue m-0">
                          اعتراض مقدم الطلب
                        </h3>
                      </div>
                      <span className="font-sans text-[11px] text-text-muted">
                        {formatArabicDateTime(dispute.createdAt)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-primary-blue text-white font-heading text-xs font-bold flex items-center justify-center">
                        {studentName.charAt(0)}
                      </div>
                      <div>
                        <strong className="block font-sans text-xs text-primary-blue">{studentName}</strong>
                        <span className="font-sans text-[10px] text-text-muted">مقدم الطلب</span>
                      </div>
                    </div>

                    <div className="bg-surface border border-border-subtle rounded-2xl p-4 font-sans text-xs sm:text-sm text-text-primary leading-relaxed">
                      {dispute.reason}
                    </div>
                  </div>
                </div>

                {/* المرحلة 2: رد المزوّد */}
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-9 h-9 rounded-full bg-sky-100 text-primary-blue flex items-center justify-center shrink-0">
                      <CornerUpLeft className="w-4 h-4" />
                    </div>
                    <div className="w-0.5 flex-1 bg-border-subtle mt-2" />
                  </div>

                  <div className="flex-1 flex flex-col gap-3 pb-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="block font-sans text-[11px] text-text-muted">المرحلة 2 من 3</span>
                        <h3 className="font-heading text-base font-bold text-primary-blue m-0">
                          رد المزوّد
                        </h3>
                      </div>
                      {dispute.repliedAt && (
                        <span className="font-sans text-[11px] text-text-muted">
                          {formatArabicDateTime(dispute.repliedAt)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-sky-100 text-primary-blue font-heading text-xs font-bold flex items-center justify-center">
                        {providerName.charAt(0)}
                      </div>
                      <div>
                        <strong className="block font-sans text-xs text-primary-blue">{providerName}</strong>
                        <span className="font-sans text-[10px] text-text-muted">مقدم الخدمة</span>
                      </div>
                    </div>

                    {dispute.reply ? (
                      <div className="bg-surface border border-border-subtle rounded-2xl p-4 font-sans text-xs sm:text-sm text-text-primary leading-relaxed">
                        {dispute.reply}
                      </div>
                    ) : isCurrentUserProvider ? (
                      <form onSubmit={handleReplySubmit} className="flex flex-col gap-3">
                        <textarea
                          rows={3}
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="اكتب ردك وتوضيحك بخصوص الاعتراض..."
                          className="w-full p-3.5 rounded-xl border border-border-subtle bg-surface font-sans text-xs text-text-primary focus:outline-none focus:border-primary-blue resize-none"
                        />
                        {errorMsg && (
                          <p className="font-sans text-xs text-error m-0">{errorMsg}</p>
                        )}
                        <div className="flex justify-end">
                          <Button
                            type="submit"
                            size="sm"
                            disabled={replyMutation.isPending}
                            className="!rounded-xl !bg-primary-blue !text-white px-5"
                          >
                            {replyMutation.isPending ? "جاري الإرسال..." : "إرسال الرد"}
                          </Button>
                        </div>
                      </form>
                    ) : (
                      <div className="bg-surface border border-border-subtle rounded-2xl p-4 font-sans text-xs text-text-muted">
                        بانتظار رد مقدم الخدمة على الاعتراض...
                      </div>
                    )}
                  </div>
                </div>

                {/* المرحلة 3: القرار النهائي */}
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                        isResolved
                          ? "bg-[#F6BE1F] text-primary-blue"
                          : "bg-surface border border-border-subtle text-text-muted"
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="block font-sans text-[11px] text-text-muted">المرحلة 3 من 3</span>
                        <div className="flex items-center gap-2">
                          <h3 className="font-heading text-base font-bold text-primary-blue m-0">
                            القرار النهائي
                          </h3>
                          {isResolved && (
                            <span className="px-2.5 py-0.5 rounded-full border border-border-strong font-sans text-[10px] font-bold text-primary-blue">
                              قرار نهائي • تقسيم الساعات
                            </span>
                          )}
                        </div>
                      </div>
                      {dispute.resolvedAt && (
                        <span className="font-sans text-[11px] text-text-muted">
                          {formatArabicDateTime(dispute.resolvedAt)}
                        </span>
                      )}
                    </div>

                    <div
                      className={`rounded-2xl p-4 font-sans text-xs sm:text-sm leading-relaxed border ${
                        isResolved
                          ? "bg-[#FAF7EC] border-[#F6BE1F] text-text-primary"
                          : "bg-surface border-border-subtle text-text-muted"
                      }`}
                    >
                      {isResolved
                        ? dispute.resolutionNote ||
                          dispute.adminDecision ||
                          "تمت مراجعة الاتفاقية والاعتراض والرد وإصدار القرار النهائي."
                        : "ستقوم إدارة المنصة بمراجعة الاعتراض والرد وإصدار القرار النهائي قريباً."}
                    </div>
                  </div>
                </div>

                <p className="font-sans text-[11px] text-text-muted border-t border-border-subtle pt-4 m-0">
                  الاعتراض والرد نصّان فقط بدون مرفقات، وقرار الأدمن نهائي.
                </p>
              </div>
            )}
          </div>

          {/* العمود الأيسر: الاتفاقية المعنية + توزيع الساعات (4 أعمدة) */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            {/* بطاقة الاتفاقية المعنية */}
            <div className="bg-surface-elevated border border-border-subtle rounded-[20px] p-6 flex flex-col gap-4 shadow-2xs">
              <h3 className="font-heading text-base font-bold text-primary-blue m-0">
                الاتفاقية المعنية
              </h3>

              <div className="flex flex-col gap-3 font-sans text-xs">
                <div>
                  <span className="block text-[11px] text-text-muted">الخدمة</span>
                  <strong className="text-primary-blue">{skillTitle}</strong>
                </div>

                <div>
                  <span className="block text-[11px] text-text-muted">الطرفان</span>
                  <div className="flex items-center gap-1.5 font-bold text-primary-blue mt-0.5">
                    <span>{studentName}</span>
                    <ArrowLeftRight className="w-3.5 h-3.5 text-text-muted" />
                    <span>{providerName}</span>
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] text-text-muted">موعد التسليم المتفق عليه</span>
                  <strong className="text-primary-blue">{deliveryDateStr}</strong>
                </div>
              </div>

              {resolvedAgreementId && (
                <div className="border-t border-border-subtle pt-3">
                  <Link
                    to={`/agreements/${resolvedAgreementId}`}
                    className="font-sans text-xs font-bold text-primary-blue hover:underline inline-flex items-center gap-1"
                  >
                    <span>عرض تفاصيل الاتفاقية</span>
                    <span>‹</span>
                  </Link>
                </div>
              )}
            </div>

            {/* بطاقة توزيع الساعات بحسب القرار */}
            <div className="bg-primary-blue text-white rounded-[20px] p-6 flex flex-col gap-4 shadow-md">
              <h3 className="font-heading text-sm font-bold text-white text-center m-0">
                توزيع الساعات بحسب القرار
              </h3>

              {/* شريط النسبة */}
              <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden flex">
                <div
                  className="h-full bg-[#F6BE1F]"
                  style={{ width: `${providerSharePercent}%` }}
                />
                <div
                  className="h-full bg-sky-300"
                  style={{ width: `${100 - providerSharePercent}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-center pt-1">
                <div>
                  <div className="font-heading text-2xl font-extrabold text-[#F6BE1F]" dir="ltr">
                    {formatHoursClock(providerHours)}
                  </div>
                  <span className="font-sans text-[11px] text-white/80">
                    للمقدّم • {providerName}
                  </span>
                </div>

                <div>
                  <div className="font-heading text-2xl font-extrabold text-sky-300" dir="ltr">
                    {formatHoursClock(studentHours)}
                  </div>
                  <span className="font-sans text-[11px] text-white/80">
                    لمقدمة الطلب • {studentName}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
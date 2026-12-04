import { useState } from "react";
import { useSendRequestOffer } from "../../../hooks/requests/useRequests";
import Button from "../../../components/ui/Button";
import { Clock, MapPin, Calendar, Sparkles, CheckCircle2, Send, Plus } from "lucide-react";

const getStudentName = (req) => {
  const name =
    req?.student?.name || req?.requester?.name || req?.sender?.name || req?.user?.name || req?.studentName || req?.name;

  return typeof name === "string" && name.trim().length > 0 ? name.trim() : "مستخدم Skillink";
};

const getSkillTitle = (req) =>
  req?.skill?.description || req?.skill?.title || req?.skill?.name || req?.skill?.category?.name || "مهارة مطلوبة";

const formatRelativeArabicDate = (rawDate) => {
  if (!rawDate) return "اليوم";
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return "اليوم";

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfTarget = new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());

  const diffDays = Math.round((startOfToday.getTime() - startOfTarget.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return "اليوم";
  if (diffDays === 1) return "أمس";
  if (diffDays === 2) return "منذ يومين";
  if (diffDays >= 3 && diffDays <= 10) return `منذ ${diffDays} أيام`;
  if (diffDays > 10 && diffDays < 30) return `منذ ${diffDays} يوماً`;

  return parsed.toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const calcDeliveryDaysFromDate = (dateStr) => {
  if (!dateStr) return 1;
  const target = new Date(dateStr);
  if (Number.isNaN(target.getTime())) return 1;

  const now = new Date();
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startTarget = new Date(target.getFullYear(), target.getMonth(), target.getDate());

  const diff = Math.ceil((startTarget.getTime() - startToday.getTime()) / (1000 * 60 * 60 * 24));

  return Math.min(90, Math.max(1, diff));
};

const formatDeliveryDateFromDays = (baseDateStr, deliveryDays) => {
  if (!deliveryDays || Number(deliveryDays) <= 0) return "موعد مرن";
  const base = baseDateStr ? new Date(baseDateStr) : new Date();
  const start = Number.isNaN(base.getTime()) ? new Date() : new Date(base);
  start.setDate(start.getDate() + Number(deliveryDays));

  return start.toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const formatValidationError = (err) => {
  const msg = err?.response?.data?.message;
  if (Array.isArray(msg)) return msg.join(" • ");
  if (typeof msg === "string" && msg.trim()) return msg;
  return "تعذر إرسال العرض حالياً، يرجى التحقق من البيانات وحالة الطلب.";
};

export default function IncomingRequestsTab({ requests, isLoading }) {
  const [expandedId, setExpandedId] = useState(null);
  const [formData, setFormData] = useState({});
  const [rowErrors, setRowErrors] = useState({});

  const offerMutation = useSendRequestOffer();

  const handleFieldChange = (id, field, value) => {
    setRowErrors((prev) => ({ ...prev, [id]: "" }));
    setFormData((prev) => ({
      ...prev,
      [id]: {
        hours: "",
        deliveryDate: "",
        sessionType: "ONLINE",
        ...(prev[id] || {}),
        [field]: value,
      },
    }));
  };

  const handleSubmitOffer = (reqId, currentForm) => {
    const parsedHours = Number(currentForm.hours);
    if (!Number.isInteger(parsedHours) || parsedHours < 1) {
      setRowErrors((prev) => ({
        ...prev,
        [reqId]: "يرجى إدخال عدد ساعات صحيح (رقم صحيح 1 أو أكثر).",
      }));
      return;
    }

    if (!currentForm.deliveryDate) {
      setRowErrors((prev) => ({
        ...prev,
        [reqId]: "يرجى اختيار تاريخ التسليم.",
      }));
      return;
    }

    const deliveryDays = calcDeliveryDaysFromDate(currentForm.deliveryDate);
    const sessionType = currentForm.sessionType || "ONLINE";

    offerMutation.mutate(
      {
        requestId: reqId,
        hours: parsedHours,
        deliveryDays,
        sessionType,
      },
      {
        onSuccess: () => {
          setExpandedId(null);
          setRowErrors((prev) => ({ ...prev, [reqId]: "" }));
        },
        onError: (err) => {
          setRowErrors((prev) => ({
            ...prev,
            [reqId]: formatValidationError(err),
          }));
        },
      },
    );
  };

  if (isLoading) {
    return <p className="text-center text-xs text-text-muted py-8">جاري تحميل الطلبات الواردة...</p>;
  }

  if (!requests.length) {
    return (
      <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-8 text-center text-xs text-text-muted shadow-2xs">
        لا توجد طلبات واردة حالياً.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {requests.map((req) => {
        const isExpanded = expandedId === req.id;
        const studentName = getStudentName(req);
        const skillTitle = getSkillTitle(req);
        const relativeDate = formatRelativeArabicDate(req.createdAt);

        const statusUpper = (req.status || "PENDING").toUpperCase();
        const offerSent = statusUpper === "OFFERED" || statusUpper === "OFFER_SENT" || req.offerHours != null;
        const isNewPending = statusUpper === "PENDING" && !offerSent;

        const initial = studentName.trim().charAt(0) || "م";

        const currentForm = formData[req.id] || {
          hours: "",
          deliveryDate: "",
          sessionType: "ONLINE",
        };

        const offerHours = req.offerHours ?? 0;
        const offerDeliveryDays = req.offerDeliveryDays ?? null;
        const offerSessionType = req.offerSessionType || "ONLINE";
        const formattedDelivery = formatDeliveryDateFromDays(req.updatedAt || req.createdAt, offerDeliveryDays);

        const errorForCard = rowErrors[req.id];

        return (
          <div
            key={req.id}
            className="bg-surface-elevated border border-border-subtle rounded-[20px] p-5 sm:p-6 flex flex-col gap-4 shadow-2xs"
          >
            {/* الصف العلوي: الاسم + شارة طلب جديد / تم إرسال العرض + التاريخ، والمهارة بموازاته على اليسار */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-primary-blue text-white font-heading font-bold text-base flex items-center justify-center shrink-0">
                  {initial}
                </div>

                <div className="flex flex-col gap-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-sans text-sm sm:text-base font-bold text-primary-blue">{studentName}</span>

                    {isNewPending && (
                      <span className="inline-flex items-center font-sans text-[10px] font-bold text-amber-950 bg-[#F6BE1F] px-2.5 py-0.5 rounded-full">
                        طلب جديد
                      </span>
                    )}

                    {offerSent && (
                      <span className="inline-flex items-center gap-1 font-sans text-[10px] font-bold text-primary-blue bg-sky-100 px-2.5 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>تم إرسال العرض</span>
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 font-sans text-[11px] text-text-muted">
                    <Calendar className="w-3 h-3 text-primary-blue/70" />
                    {relativeDate}
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 font-sans text-xs font-bold text-primary-blue bg-sky-100 px-3.5 py-1.5 rounded-xl shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{skillTitle}</span>
              </span>
            </div>

            {/* نص الطلب */}
            <p className="font-sans text-xs sm:text-sm text-text-secondary m-0 leading-relaxed">
              {req.description || "طلب تبادل مهارة"}
            </p>

            {/* زر إعداد العرض في الأسفل على اليسار */}
            {isNewPending && !isExpanded && (
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setRowErrors((prev) => ({ ...prev, [req.id]: "" }));
                    setExpandedId(req.id);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary-blue text-white font-sans text-xs font-bold hover:opacity-90 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>إعداد عرض</span>
                </button>
              </div>
            )}

            {/* صندوق إعداد العرض */}
            {isNewPending && isExpanded && (
              <div className="bg-[#FAF7EC] border border-[#EDE6D3] rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
                <h4 className="font-heading text-sm font-bold text-primary-blue m-0">إعداد العرض</h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-bold text-primary-blue">ساعات العمل</label>
                    <input
                      type="number"
                      min={1}
                      max={100}
                      step={1}
                      value={currentForm.hours}
                      onChange={(e) => handleFieldChange(req.id, "hours", e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-border-subtle bg-surface-elevated font-sans text-xs text-text-primary focus:outline-none focus:border-primary-blue"
                      placeholder="مثال: 3"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-bold text-primary-blue">تاريخ التسليم</label>
                    <input
                      type="date"
                      value={currentForm.deliveryDate}
                      onChange={(e) => handleFieldChange(req.id, "deliveryDate", e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-border-subtle bg-surface-elevated font-sans text-xs text-text-primary focus:outline-none focus:border-primary-blue"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-sans text-xs font-bold text-primary-blue">طريقة تقديم الخدمة</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleFieldChange(req.id, "sessionType", "ONLINE")}
                      className={`h-10 rounded-xl font-sans text-xs font-bold border transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                        currentForm.sessionType === "ONLINE"
                          ? "border-primary-blue bg-primary-blue text-white"
                          : "border-border-subtle bg-surface-elevated text-text-secondary hover:bg-surface"
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>عبر الإنترنت</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleFieldChange(req.id, "sessionType", "IN_PERSON")}
                      className={`h-10 rounded-xl font-sans text-xs font-bold border transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                        currentForm.sessionType === "IN_PERSON"
                          ? "border-primary-blue bg-primary-blue text-white"
                          : "border-border-subtle bg-surface-elevated text-text-secondary hover:bg-surface"
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>شخصياً</span>
                    </button>
                  </div>
                </div>

                {errorForCard && (
                  <p className="font-sans text-xs font-bold text-error bg-error/10 border border-error/25 rounded-xl px-3.5 py-2 m-0">
                    {errorForCard}
                  </p>
                )}

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setExpandedId(null)}
                    className="px-4 py-2 rounded-xl border border-border-subtle bg-surface-elevated text-text-secondary font-sans text-xs font-bold hover:bg-surface cursor-pointer"
                  >
                    إلغاء
                  </button>

                  <Button
                    size="sm"
                    onClick={() => handleSubmitOffer(req.id, currentForm)}
                    disabled={offerMutation.isPending}
                    className="!rounded-xl !bg-primary-blue !text-white px-5 inline-flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{offerMutation.isPending ? "جاري الإرسال..." : "إرسال العرض"}</span>
                  </Button>
                </div>
              </div>
            )}

            {/* صندوق العرض الذي أرسلته بالتنسيقات المطلوبة */}
            {offerSent && (
              <div className="bg-[#FAF7EC] border border-[#EDE6D3] rounded-2xl p-4 sm:p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-heading text-sm sm:text-base font-extrabold text-[#001953]">
                    <CheckCircle2 className="w-4 h-4 text-[#001953]" />
                    <span>العرض الذي أرسلته</span>
                  </span>
                  <span className="text-[11px] text-text-muted">بانتظار رد المستفيد</span>
                </div>

                <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-sans text-black">
                  <span className="inline-flex items-center gap-1.5 font-bold text-black">
                    <Clock className="w-3.5 h-3.5 text-[#001953]" />
                    <span>ساعات العمل: {offerHours} ساعات</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 font-bold text-black">
                    <Calendar className="w-3.5 h-3.5 text-[#001953]" />
                    <span>التسليم: {formattedDelivery}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 font-bold text-black">
                    <MapPin className="w-3.5 h-3.5 text-[#001953]" />
                    <span>الطريقة: {offerSessionType === "IN_PERSON" ? "شخصياً" : "عبر الإنترنت"}</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

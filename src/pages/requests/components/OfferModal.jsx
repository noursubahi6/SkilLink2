import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { X, GraduationCap, Wrench, Video, MapPin, Send } from "lucide-react";
import { useSendRequestOffer } from "../../../hooks/requests/useRequests";

const inputClass =
  "h-11 w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 text-sm text-text-primary outline-none transition focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15";
const labelClass = "mb-1.5 block text-xs font-bold text-text-secondary";

const errorMessage = (err) => {
  if (err?.response?.status === 409) {
    return "لا يمكن إرسال العرض لأن حالة الطلب لم تعد قيد الانتظار (ربما تم إرسال عرض مسبقاً أو تم تعديل حالة الطلب).";
  }
  const message = err?.response?.data?.message;
  if (Array.isArray(message)) return message.join(" • ");
  if (typeof message === "string" && message.trim()) return message;
  return "تعذر إرسال العرض. تأكد من البيانات وحاول مرة أخرى.";
};

const extractAgreementId = (res, fallbackId) => {
  if (!res) return fallbackId;
  if (typeof res === "string" || typeof res === "number") return res;
  return (
    res?.agreement?.id ||
    res?.agreementId ||
    res?.data?.agreement?.id ||
    res?.data?.agreementId ||
    res?.data?.id ||
    res?.id ||
    fallbackId
  );
};

export default function OfferModal({ request, onClose, onConflict }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [type, setType] = useState("LESSON");
  const [hours, setHours] = useState("2");
  const [deliveryDays, setDeliveryDays] = useState("4");
  const [lessonAt, setLessonAt] = useState("");
  const [sessionType, setSessionType] = useState("ONLINE");
  const [error, setError] = useState("");
  const mutation = useSendRequestOffer();

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape" && !mutation.isPending) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, mutation.isPending]);

  const requesterName =
    request?.__studentName ||
    request?.student?.name ||
    request?.requester?.name ||
    request?.sender?.name ||
    "المستخدم";

  const skillTitle =
    request?.skill?.title ||
    request?.skill?.description ||
    request?.skill?.name ||
    request?.skill?.category?.name ||
    "مهارة تبادل";

  const submit = (event) => {
    event.preventDefault();
    setError("");

    const parsedHours = Number(hours);
    if (!Number.isInteger(parsedHours) || parsedHours < 1 || parsedHours > 100) {
      setError("أدخل عدد ساعات صحيحاً من 1 إلى 100.");
      return;
    }

    if (type === "SERVICE") {
      const days = Number(deliveryDays);
      if (!Number.isInteger(days) || days < 1 || days > 90) {
        setError("أدخل مدة تسليم من يوم إلى 90 يوماً.");
        return;
      }
    }

    let isoLessonAt;
    if (type === "LESSON") {
      if (!lessonAt || Number.isNaN(new Date(lessonAt).getTime())) {
        setError("اختر موعد الدرس بالتاريخ والساعة.");
        return;
      }
      const lessonDate = new Date(lessonAt);
      if (lessonDate.getTime() <= Date.now()) {
        setError("موعد الدرس يجب أن يكون في المستقبل.");
        return;
      }
      isoLessonAt = lessonDate.toISOString();
    }

    const payload = {
      requestId: request.id,
      type,
      hours: parsedHours,
      ...(type === "SERVICE"
        ? { deliveryDays: Number(deliveryDays) }
        : { lessonAt: isoLessonAt }),
      sessionType,
    };

    mutation.mutate(payload, {
      onSuccess: (responseData) => {
        const targetId = extractAgreementId(responseData, request.id);
        const agreementSnapshot = {
          ...(typeof responseData === "object" && responseData?.agreement
            ? responseData.agreement
            : {}),
          ...(typeof responseData === "object" && responseData?.data?.agreement
            ? responseData.data.agreement
            : {}),
          id: targetId,
          type,
          hours: parsedHours,
          sessionType,
          ...(type === "SERVICE"
            ? { deliveryDays: Number(deliveryDays) }
            : { lessonAt: isoLessonAt }),
          skill: request?.skill || { title: skillTitle },
          description: request?.description || "",
          student: request?.student || request?.requester || { name: requesterName },
        };

        onClose();
        navigate(`/agreements/${targetId}`, {
          state: {
            agreement: agreementSnapshot,
            agreementType: type,
            partnerName: requesterName,
            skillName: skillTitle,
          },
        });
      },
      onError: (err) => {
        if (err?.response?.status === 409) {
          onConflict?.(request.id);
          queryClient.invalidateQueries({ queryKey: ["requests-received"] });
        }
        setError(errorMessage(err));
      },
    });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-3 sm:p-5 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !mutation.isPending)
          onClose();
      }}
      role="presentation"
    >
      <section
        dir="rtl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="offer-modal-title"
        className="relative max-h-[92vh] w-full max-w-[540px] overflow-y-auto rounded-[22px] border border-border-subtle bg-surface p-5 shadow-2xl sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          disabled={mutation.isPending}
          aria-label="إغلاق"
          className="bg-surface-elevated border border-border-subtle text-text-muted hover:text-primary-blue hover:bg-surface absolute left-5 top-5 flex h-8 w-8 items-center justify-center rounded-full transition disabled:opacity-40 cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="mb-5">
          <h2
            id="offer-modal-title"
            className="m-0 text-xl font-extrabold text-primary-blue"
          >
            تقديم عرض
          </h2>
          <p className="mt-1 mb-0 text-xs text-text-muted">
            طلب من <strong className="text-text-primary">{requesterName}</strong> •{" "}
            {skillTitle}
          </p>
        </div>

        <form onSubmit={submit} className="space-y-5">
          <div>
            <span className={labelClass}>اختر نوع العرض</span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setType("SERVICE");
                  setError("");
                }}
                className={`flex h-11 items-center justify-center gap-2 rounded-xl border px-3 text-xs sm:text-sm font-bold transition cursor-pointer ${
                  type === "SERVICE"
                    ? "border-primary-blue bg-primary-blue text-white"
                    : "border-border-subtle bg-surface-elevated text-text-primary hover:border-primary-blue"
                }`}
              >
                <Wrench size={16} /> خدمة (Service)
              </button>
              <button
                type="button"
                onClick={() => {
                  setType("LESSON");
                  setError("");
                }}
                className={`flex h-11 items-center justify-center gap-2 rounded-xl border px-3 text-xs sm:text-sm font-bold transition cursor-pointer ${
                  type === "LESSON"
                    ? "border-primary-blue bg-primary-blue text-white"
                    : "border-border-subtle bg-surface-elevated text-text-primary hover:border-primary-blue"
                }`}
              >
                <GraduationCap size={17} /> درس (Lesson)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="offer-hours" className={labelClass}>
                عدد الساعات (Hours)
              </label>
              <input
                id="offer-hours"
                className={inputClass}
                type="number"
                min="1"
                max="100"
                step="1"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                required
              />
            </div>

            {type === "SERVICE" ? (
              <div>
                <label htmlFor="offer-days" className={labelClass}>
                  عدد أيام التسليم (Delivery Days)
                </label>
                <input
                  id="offer-days"
                  className={inputClass}
                  type="number"
                  min="1"
                  max="90"
                  step="1"
                  value={deliveryDays}
                  onChange={(e) => setDeliveryDays(e.target.value)}
                  required
                />
                <p className="mt-1 mb-0 text-[10px] text-text-muted">
                  الحد المسموح من 1 إلى 90 يوماً.
                </p>
              </div>
            ) : (
              <div>
                <label htmlFor="offer-lesson-at" className={labelClass}>
                  موعد الدرس (Lesson Date)
                </label>
                <input
                  id="offer-lesson-at"
                  className={inputClass}
                  type="datetime-local"
                  value={lessonAt}
                  onChange={(e) => setLessonAt(e.target.value)}
                  required
                />
                <p className="mt-1 mb-0 text-[10px] text-text-muted">
                  ساعة واحدة على الأقل وبحد أقصى 90 يوماً.
                </p>
              </div>
            )}
          </div>

          <div>
            <span className={labelClass}>نوع الجلسة (Session Type)</span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setSessionType("ONLINE")}
                className={`flex h-11 items-center justify-center gap-2 rounded-xl border px-2 text-xs font-bold transition cursor-pointer ${
                  sessionType === "ONLINE"
                    ? "border-primary-blue bg-primary-blue text-white"
                    : "border-border-subtle bg-surface-elevated text-text-primary hover:border-primary-blue"
                }`}
              >
                <Video size={16} /> عبر الإنترنت (Online)
              </button>
              <button
                type="button"
                onClick={() => setSessionType("IN_PERSON")}
                className={`flex h-11 items-center justify-center gap-2 rounded-xl border px-2 text-xs font-bold transition cursor-pointer ${
                  sessionType === "IN_PERSON"
                    ? "border-primary-blue bg-primary-blue text-white"
                    : "border-border-subtle bg-surface-elevated text-text-primary hover:border-primary-blue"
                }`}
              >
                <MapPin size={16} /> شخصياً (In Person)
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="m-0 rounded-xl border border-error/30 bg-error/10 px-3 py-2 text-xs font-bold text-error"
            >
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-start">
            <button
              type="button"
              onClick={onClose}
              disabled={mutation.isPending}
              className="h-11 rounded-xl border border-border-strong bg-surface-elevated px-6 text-sm font-bold text-text-primary transition hover:bg-surface disabled:opacity-50 cursor-pointer"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary-blue px-6 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              <Send size={15} />{" "}
              {mutation.isPending ? "جاري الإرسال..." : "إرسال العرض"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
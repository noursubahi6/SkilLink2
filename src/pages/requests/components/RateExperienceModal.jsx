import { useState } from "react";
import { X, Star } from "lucide-react";
import { useCreateRating } from "../../../hooks/ratings/useRatings";
import Button from "../../../components/ui/Button";

const RATING_LABELS = {
  1: "سيئ - 1 من 5",
  2: "مقبول - 2 من 5",
  3: "جيد - 3 من 5",
  4: "جيد جداً - 4 من 5",
  5: "ممتاز - 5 من 5",
};

export default function RateExperienceModal({
  isOpen,
  onClose,
  agreementId,
  partnerName,
  skillName,
}) {
  const [stars, setStars] = useState(4);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [comment, setComment] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const createRatingMutation = useCreateRating();

  if (!isOpen) return null;

  const activeStars = hoveredStar || stars;
  const initial = (partnerName || "ش").trim().charAt(0);

  const handleSubmit = () => {
    setErrorMsg("");
    const payload = {
      agreementId: Number(agreementId),
      stars: Number(stars),
      ...(comment.trim() ? { comment: comment.trim() } : {}),
    };

    createRatingMutation.mutate(payload, {
      onSuccess: () => {
        setComment("");
        onClose();
      },
      onError: (err) => {
        const msg = err?.response?.data?.message || "تعذر إرسال التقييم حالياً.";
        setErrorMsg(Array.isArray(msg) ? msg.join(" • ") : msg);
      },
    });
  };

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div className="bg-surface-elevated border border-border-subtle rounded-[24px] w-full max-w-[460px] p-6 sm:p-7 relative shadow-xl flex flex-col gap-5">
        {/* زر الإغلاق العلوي */}
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          className="absolute top-5 left-5 w-8 h-8 rounded-full bg-surface text-text-muted hover:text-primary-blue flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* العنوان والوصف */}
        <div className="text-center pt-1">
          <h3 className="font-heading text-xl font-extrabold text-primary-blue m-0">
            قيّم تجربتك
          </h3>
          <p className="font-sans text-xs text-text-secondary m-0 mt-1.5">
            شاركنا رأيك وساعدنا على تحسين تجربة تبادل المهارات.
          </p>
        </div>

        {/* بطاقة الشريك والمهارة */}
        <div className="bg-[#FAF7EC] border border-[#EDE6D3] rounded-2xl p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full bg-primary-blue text-white font-heading font-bold text-base flex items-center justify-center shrink-0">
            {initial}
          </div>
          <div className="min-w-0">
            <h4 className="font-heading text-sm font-bold text-primary-blue m-0 truncate">
              قيّم تجربتك مع {partnerName}
            </h4>
            <p className="font-sans text-xs text-text-secondary m-0 mt-0.5 truncate">
              مقدم الخدمة • {skillName}
            </p>
          </div>
        </div>

        {/* النجوم الخمس وشارة التقييم */}
        <div className="flex flex-col items-center gap-2.5">
          <div className="flex items-center gap-2" dir="ltr">
            {[1, 2, 3, 4, 5].map((starNum) => {
              const isFilled = starNum <= activeStars;
              return (
                <button
                  key={starNum}
                  type="button"
                  onMouseEnter={() => setHoveredStar(starNum)}
                  onMouseLeave={() => setHoveredStar(0)}
                  onClick={() => setStars(starNum)}
                  className="p-1 cursor-pointer transition-transform hover:scale-110 bg-transparent border-0"
                >
                  <Star
                    className={`w-7 h-7 ${
                      isFilled
                        ? "fill-[#F6BE1F] text-[#F6BE1F]"
                        : "fill-slate-200 text-slate-200"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <span className="px-3.5 py-1 rounded-full bg-sky-100 text-primary-blue font-sans text-xs font-bold">
            {RATING_LABELS[activeStars] || `${activeStars} من 5`}
          </span>
        </div>

        {/* حقل التعليق الاختياري */}
        <div className="flex flex-col gap-1.5">
          <label className="font-sans text-xs font-bold text-primary-blue">
            أضف تعليقاً (اختياري)
          </label>
          <textarea
            rows={4}
            maxLength={500}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="اكتب تجربتك مع هذا العضو..."
            className="w-full p-3.5 rounded-xl border border-border-subtle bg-surface-elevated font-sans text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary-blue resize-none"
          />
        </div>

        {errorMsg && (
          <p className="font-sans text-xs text-error bg-error/10 px-3 py-2 rounded-lg m-0 text-center">
            {errorMsg}
          </p>
        )}

        {/* الزران السفليان */}
        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            size="md"
            onClick={handleSubmit}
            disabled={createRatingMutation.isPending}
            className="flex-1 !rounded-xl !bg-primary-blue !text-white hover:opacity-90"
          >
            {createRatingMutation.isPending ? "جاري الإرسال..." : "إرسال التقييم"}
          </Button>

          <Button
            type="button"
            size="md"
            onClick={onClose}
            className="px-5 !rounded-xl border border-border-strong !bg-surface-elevated !text-primary-blue hover:!bg-surface"
          >
            لاحقاً
          </Button>
        </div>

        <p className="font-sans text-[11px] text-text-muted text-center m-0">
          يمكن لكل طرف تقييم الاتفاقية مرة واحدة فقط.
        </p>
      </div>
    </div>
  );
}
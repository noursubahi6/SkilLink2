import { useState } from "react";
import { Star, X, Send } from "lucide-react";
import Button from "../../../components/ui/Button";
import { useCreateRating } from "../../../hooks/ratings/useRatings";

export default function AddRatingModal({
  isOpen,
  onClose,
  agreementId,
  partnerName = "العضو",
}) {
  const [stars, setStars] = useState(5);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [comment, setComment] = useState("");

  const createRatingMutation = useCreateRating();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreementId) return;

    await createRatingMutation.mutateAsync({
      agreementId: Number(agreementId),
      stars,
      comment: comment.trim(),
    });

    setComment("");
    setStars(5);
    onClose();
  };

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div className="bg-surface-elevated border border-border-subtle rounded-[20px] w-full max-w-[440px] p-6 relative shadow-xl flex flex-col gap-5">
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          className="absolute top-4 left-4 w-8 h-8 rounded-full bg-surface text-text-muted hover:text-primary-blue flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center">
          <h3 className="font-heading text-xl font-bold text-primary-blue m-0">
            تقييم جلسة التبادل
          </h3>
          <p className="font-sans text-xs sm:text-sm text-text-secondary m-0 mt-1">
            كيف كانت تجربتك في التبادل المعرفي مع {partnerName}؟
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* اختيار النجوم 1 إلى 5 */}
          <div className="flex items-center justify-center gap-2 py-2">
            {[1, 2, 3, 4, 5].map((num) => {
              const isFilled = num <= (hoveredStar || stars);
              return (
                <button
                  key={num}
                  type="button"
                  onMouseEnter={() => setHoveredStar(num)}
                  onMouseLeave={() => setHoveredStar(0)}
                  onClick={() => setStars(num)}
                  className="p-1 cursor-pointer transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 ${
                      isFilled
                        ? "fill-golden-yellow text-golden-yellow"
                        : "text-border-strong"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* تعليق التقييم */}
          <div className="flex flex-col gap-1.5">
            <label className="font-sans text-xs font-bold text-primary-blue">
              رأيك في الجلسة (اختياري)
            </label>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="اكتب تعليقاً قصيراً يصف جودة الشرح والالتزام بالموعد..."
              className="w-full p-3 rounded-xl border border-border-subtle bg-surface font-sans text-xs sm:text-sm text-text-primary focus:outline-none focus:border-primary-blue resize-none"
            />
          </div>

          <div className="flex items-center gap-3 pt-1">
            <Button
              type="submit"
              size="md"
              disabled={createRatingMutation.isPending}
              className="flex-1 !rounded-xl !bg-primary-blue !text-white hover:opacity-90"
            >
              <Send className="w-4 h-4" />
              <span>
                {createRatingMutation.isPending ? "جاري الإرسال..." : "إرسال التقييم"}
              </span>
            </Button>

            <Button
              size="md"
              onClick={onClose}
              className="!rounded-xl border border-border-strong !bg-surface-elevated !text-primary-blue hover:!bg-surface"
            >
              إلغاء
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
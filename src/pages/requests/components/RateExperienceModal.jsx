import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star } from "lucide-react";
import { useCreateRating } from "../../../hooks/ratings/useRatings";
import { resolveAvatarUrl } from "../../../api/user/profileApi";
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
  partnerAvatarUrl,
  skillName,
}) {
  const [stars, setStars] = useState(4);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [comment, setComment] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const createRatingMutation = useCreateRating();

  const activeStars = hoveredStar || stars;
  const initial = (partnerName || "ش").trim().charAt(0);
  const fullAvatarUrl = resolveAvatarUrl(partnerAvatarUrl);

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
    <AnimatePresence>
      {isOpen && (
        <motion.div
          dir="rtl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative overflow-hidden bg-surface-elevated border border-border-subtle rounded-[24px] w-full max-w-[460px] p-6 sm:p-7 shadow-xl flex flex-col gap-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-1.5 bg-gradient-to-l from-primary-blue via-secondary-blue to-golden-yellow"
            />

            <motion.button
              type="button"
              whileHover={{ scale: 1.08, rotate: 90 }}
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 0.25 }}
              onClick={onClose}
              aria-label="إغلاق"
              className="absolute top-5 left-5 w-8 h-8 rounded-full bg-surface text-text-muted hover:text-primary-blue flex items-center justify-center cursor-pointer border-0"
            >
              <X className="w-4 h-4" />
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="text-center pt-1"
            >
              <h3 className="font-heading text-xl font-extrabold text-primary-blue m-0">قيّم تجربتك</h3>
              <p className="font-sans text-xs text-text-secondary m-0 mt-1.5">
                شاركنا رأيك وساعدنا على تحسين تجربة تبادل المهارات.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              whileHover={{ y: -2 }}
              className="bg-surface border border-border-subtle rounded-2xl p-4 flex items-center gap-3.5"
            >
              <motion.div
                whileHover={{ scale: 1.08, rotate: [0, -4, 4, 0] }}
                className="relative w-11 h-11 rounded-full overflow-hidden bg-primary-blue text-white font-heading font-bold text-base flex items-center justify-center border border-border-subtle shrink-0"
              >
                <span>{initial}</span>
                {fullAvatarUrl && (
                  <img
                    src={fullAvatarUrl}
                    alt={partnerName || "شريك التبادل"}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
              </motion.div>

              <div className="min-w-0">
                <h4 className="font-heading text-sm font-bold text-primary-blue m-0 truncate">
                  قيّم تجربتك مع {partnerName}
                </h4>
                <p className="font-sans text-xs text-text-secondary m-0 mt-0.5 truncate">مقدم الخدمة • {skillName}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="flex flex-col items-center gap-2.5"
            >
              <div className="flex items-center gap-2" dir="ltr">
                {[1, 2, 3, 4, 5].map((starNum) => {
                  const isFilled = starNum <= activeStars;
                  return (
                    <motion.button
                      key={starNum}
                      type="button"
                      whileHover={{ scale: 1.18, rotate: [-4, 4, 0] }}
                      whileTap={{ scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      onMouseEnter={() => setHoveredStar(starNum)}
                      onMouseLeave={() => setHoveredStar(0)}
                      onClick={() => setStars(starNum)}
                      className="p-1 cursor-pointer bg-transparent border-0"
                    >
                      <Star
                        className={`w-7 h-7 transition-colors ${
                          isFilled ? "fill-golden-yellow text-golden-yellow" : "fill-border-subtle text-border-subtle"
                        }`}
                      />
                    </motion.button>
                  );
                })}
              </div>

              <motion.span
                key={activeStars}
                initial={{ scale: 0.92, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="px-3.5 py-1 rounded-full bg-sky-100 dark:bg-primary-blue/20 text-primary-blue font-sans text-xs font-bold"
              >
                {RATING_LABELS[activeStars] || `${activeStars} من 5`}
              </motion.span>
            </motion.div>

            <div className="flex flex-col gap-1.5">
              <label className="font-sans text-xs font-bold text-primary-blue">أضف تعليقاً (اختياري)</label>
              <textarea
                rows={4}
                maxLength={500}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="اكتب تجربتك مع هذا العضو..."
                className="w-full p-3.5 rounded-xl border border-border-subtle bg-surface-elevated font-sans text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15 resize-none transition-all"
              />
            </div>

            <AnimatePresence>
              {errorMsg && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, x: [0, -5, 5, -3, 3, 0], y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="font-sans text-xs text-error bg-error/10 px-3 py-2 rounded-lg m-0 text-center"
                >
                  {errorMsg}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="flex items-center gap-2.5">
              <motion.div whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.97 }} className="flex-1">
                <Button
                  type="button"
                  size="md"
                  onClick={handleSubmit}
                  disabled={createRatingMutation.isPending}
                  className="w-full !rounded-xl !bg-primary-blue !text-white hover:opacity-90"
                >
                  {createRatingMutation.isPending ? "جاري الإرسال..." : "إرسال التقييم"}
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                <Button
                  type="button"
                  size="md"
                  onClick={onClose}
                  className="px-5 !rounded-xl border border-border-strong !bg-surface-elevated !text-primary-blue hover:!bg-surface"
                >
                  لاحقاً
                </Button>
              </motion.div>
            </div>

            <p className="font-sans text-[11px] text-text-muted text-center m-0">
              يمكن لكل طرف تقييم الاتفاقية مرة واحدة فقط.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

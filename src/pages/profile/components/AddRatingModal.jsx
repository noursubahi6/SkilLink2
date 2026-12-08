import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, X, Send } from "lucide-react";
import Button from "../../../components/ui/Button";
import { useCreateRating } from "../../../hooks/ratings/useRatings";

export default function AddRatingModal({ isOpen, onClose, agreementId, partnerName = "العضو" }) {
  const [stars, setStars] = useState(5);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [comment, setComment] = useState("");

  const createRatingMutation = useCreateRating();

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
            className="relative overflow-hidden bg-surface-elevated border border-border-subtle rounded-[20px] w-full max-w-[440px] p-6 shadow-xl flex flex-col gap-5"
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
              className="absolute top-4 left-4 w-8 h-8 rounded-full bg-surface text-text-muted hover:text-primary-blue flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="text-center"
            >
              <h3 className="font-heading text-xl font-bold text-primary-blue m-0">تقييم جلسة التبادل</h3>
              <p className="font-sans text-xs sm:text-sm text-text-secondary m-0 mt-1">
                كيف كانت تجربتك في التبادل المعرفي مع {partnerName}؟
              </p>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center justify-center gap-2 py-2">
                {[1, 2, 3, 4, 5].map((num) => {
                  const isFilled = num <= (hoveredStar || stars);
                  return (
                    <motion.button
                      key={num}
                      type="button"
                      whileHover={{ scale: 1.18, rotate: [-4, 4, 0] }}
                      whileTap={{ scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      onMouseEnter={() => setHoveredStar(num)}
                      onMouseLeave={() => setHoveredStar(0)}
                      onClick={() => setStars(num)}
                      className="p-1 cursor-pointer bg-transparent border-0"
                    >
                      <Star
                        className={`w-8 h-8 transition-colors ${
                          isFilled ? "fill-golden-yellow text-golden-yellow" : "text-border-strong"
                        }`}
                      />
                    </motion.button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs font-bold text-primary-blue">رأيك في الجلسة (اختياري)</label>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="اكتب تعليقاً قصيراً يصف جودة الشرح والالتزام بالموعد..."
                  className="w-full p-3 rounded-xl border border-border-subtle bg-surface font-sans text-xs sm:text-sm text-text-primary focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15 resize-none transition-all"
                />
              </div>

              <div className="flex items-center gap-3 pt-1">
                <motion.div whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.97 }} className="flex-1">
                  <Button
                    type="submit"
                    size="md"
                    disabled={createRatingMutation.isPending}
                    className="w-full !rounded-xl !bg-primary-blue !text-white hover:opacity-90 gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{createRatingMutation.isPending ? "جاري الإرسال..." : "إرسال التقييم"}</span>
                  </Button>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    type="button"
                    size="md"
                    onClick={onClose}
                    className="!rounded-xl border border-border-strong !bg-surface-elevated !text-primary-blue hover:!bg-surface"
                  >
                    إلغاء
                  </Button>
                </motion.div>
              </div>
            </motion.form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

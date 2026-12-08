import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Info, X, Check } from "lucide-react";
import Button from "../../../components/ui/Button";

export default function ConfirmSaveModal({ isOpen, onClose, onConfirm, offeredSkills = [], isSaving = false }) {
  const offeredNames = offeredSkills.map((s) => `«${s.title}»`).join(" • ");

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
            className="relative overflow-hidden bg-surface-elevated border border-border-subtle rounded-[20px] w-full max-w-[460px] p-6 sm:p-7 shadow-xl flex flex-col items-center text-center gap-4"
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
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.1 }}
              className="w-12 h-12 rounded-full bg-secondary-blue/20 text-primary-blue flex items-center justify-center mt-1"
            >
              <CheckCircle2 className="w-6 h-6" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
            >
              <h3 className="font-heading text-xl font-bold text-primary-blue m-0">تأكيد حفظ التغييرات</h3>
              <p className="font-sans text-xs sm:text-sm text-text-secondary m-0 mt-1.5 leading-relaxed">
                هل أنت متأكد من حفظ التعديلات الجديدة على ملفك الشخصي؟ سيتم تحديث معلوماتك ومهاراتك المعروضة للأعضاء
                فوراً.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="w-full rounded-xl bg-[#FAF7EC] dark:bg-surface border border-[#EDE6D3] dark:border-border-subtle p-4 text-right flex flex-col gap-2"
            >
              <div className="flex items-center gap-1.5 text-primary-blue font-sans text-xs font-bold">
                <Info className="w-4 h-4 text-golden-yellow shrink-0" />
                <span>ملخص التعديلات التي ستُطبق:</span>
              </div>

              <ul className="m-0 pr-5 flex flex-col gap-1 font-sans text-xs text-text-secondary list-disc marker:text-golden-yellow">
                <li>تحديث النبذة التعريفية وساعات التواجد الأسبوعية</li>
                {offeredNames && <li>تأكيد المهارات المقدّمة: {offeredNames}</li>}
                <li>تحديث قائمة المهارات المرغوب تعلمها</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="w-full flex items-center gap-3 pt-2"
            >
              <motion.div whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.97 }} className="flex-1">
                <Button
                  size="md"
                  disabled={isSaving}
                  onClick={onConfirm}
                  className="w-full !rounded-xl !bg-primary-blue !text-white font-bold hover:opacity-90 shadow-xs gap-1.5"
                >
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{isSaving ? "جاري الحفظ..." : "نعم، تأكيد الحفظ"}</span>
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                <Button
                  size="md"
                  disabled={isSaving}
                  onClick={onClose}
                  className="!rounded-xl border border-border-strong !bg-surface-elevated !text-primary-blue font-bold hover:!bg-surface px-5 shrink-0"
                >
                  متابعة التعديل
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

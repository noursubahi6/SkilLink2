import { motion, AnimatePresence } from "framer-motion";
import { X, Banknote, BadgeCheck } from "lucide-react";
import Button from "../../../components/ui/Button";

export default function PurchasePackageModal({ pkg, isOpen, isSubmitting = false, errorMsg = "", onClose, onConfirm }) {
  const formattedHours = pkg ? `${String(pkg.hours).padStart(2, "0")}:00 ${pkg.hours === 1 ? "ساعة" : "ساعات"}` : "";

  return (
    <AnimatePresence>
      {isOpen && pkg && (
        <motion.div
          dir="rtl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="purchase-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="w-full max-w-[440px] bg-surface-elevated rounded-[28px] p-6 sm:p-7 shadow-2xl flex flex-col gap-5 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <motion.div
                  initial={{ rotate: -12, scale: 0.85 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.08 }}
                >
                  <Banknote className="w-6 h-6 text-primary-blue shrink-0" />
                </motion.div>
                <h3
                  id="purchase-modal-title"
                  className="font-heading text-lg sm:text-xl font-extrabold text-primary-blue m-0"
                >
                  تأكيد شراء الباقة
                </h3>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                transition={{ duration: 0.2 }}
                onClick={onClose}
                disabled={isSubmitting}
                aria-label="إغلاق"
                className="w-9 h-9 rounded-full bg-surface text-text-secondary hover:bg-border-subtle flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              className="bg-[#FAF7EC] rounded-2xl p-5 flex flex-col gap-3.5 border border-border-subtle"
            >
              <div className="flex items-center justify-between gap-3 font-sans text-xs sm:text-sm">
                <span className="text-text-secondary font-medium">الباقة المختارة</span>
                <strong className="text-primary-blue font-extrabold">{pkg.name}</strong>
              </div>

              <div className="flex items-center justify-between gap-3 font-sans text-xs sm:text-sm">
                <span className="text-text-secondary font-medium">الرصيد المضاف</span>
                <strong dir="ltr" className="text-secondary-blue font-extrabold">
                  +{formattedHours}
                </strong>
              </div>

              <div className="bg-[#F3EFE2] rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 mt-1">
                <span className="font-heading text-sm font-bold text-primary-blue">المبلغ الإجمالي</span>
                <strong className="font-heading text-lg sm:text-xl font-extrabold text-primary-blue">
                  {pkg.price} {pkg.currency}
                </strong>
              </div>
            </motion.div>

            {errorMsg && (
              <motion.p
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: [0, -5, 5, -3, 3, 0] }}
                transition={{ duration: 0.35 }}
                className="font-sans text-xs text-error text-center m-0"
              >
                {errorMsg}
              </motion.p>
            )}

            <div className="flex items-center gap-3 pt-1">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="flex-1">
                <Button
                  type="button"
                  size="md"
                  disabled={isSubmitting}
                  onClick={() => onConfirm(pkg)}
                  className="w-full !rounded-xl !bg-primary-blue !text-white hover:opacity-95 font-bold gap-2"
                >
                  <BadgeCheck className="w-4 h-4 shrink-0" />
                  <span>{isSubmitting ? "جاري الدفع..." : "تأكيد الدفع"}</span>
                </Button>
              </motion.div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onClose}
                disabled={isSubmitting}
                className="px-5 h-[44px] rounded-xl bg-surface text-text-primary hover:bg-border-subtle font-sans text-xs sm:text-sm font-bold transition-colors cursor-pointer disabled:opacity-50"
              >
                إلغاء
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

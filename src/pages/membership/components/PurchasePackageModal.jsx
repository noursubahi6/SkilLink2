import { X, Banknote, BadgeCheck } from "lucide-react";
import Button from "../../../components/ui/Button";

export default function PurchasePackageModal({
  pkg,
  isOpen,
  isSubmitting = false,
  errorMsg = "",
  onClose,
  onConfirm,
}) {
  if (!isOpen || !pkg) return null;

  const formattedHours = `${String(pkg.hours).padStart(2, "0")}:00 ${
    pkg.hours === 1 ? "ساعة" : "ساعات"
  }`;

  return (
    <div
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="purchase-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] bg-surface-elevated rounded-[28px] p-6 sm:p-7 shadow-2xl flex flex-col gap-5 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* الترويسة: العنوان + زر الإغلاق */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Banknote className="w-6 h-6 text-primary-blue shrink-0" />
            <h3
              id="purchase-modal-title"
              className="font-heading text-lg sm:text-xl font-extrabold text-primary-blue m-0"
            >
              تأكيد شراء الباقة
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="إغلاق"
            className="w-9 h-9 rounded-full bg-surface text-text-secondary hover:bg-border-subtle flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* صندوق تفاصيل الباقة القادمة من الباك إند */}
        <div className="bg-[#FAF7EC] rounded-2xl p-5 flex flex-col gap-3.5 border border-border-subtle">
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
            <span className="font-heading text-sm font-bold text-primary-blue">
              المبلغ الإجمالي
            </span>
            <strong className="font-heading text-lg sm:text-xl font-extrabold text-primary-blue">
              {pkg.price} {pkg.currency}
            </strong>
          </div>
        </div>

        {/* رسالة الخطأ إن وجدت */}
        {errorMsg && (
          <p className="font-sans text-xs text-error text-center m-0">{errorMsg}</p>
        )}

        {/* أزرار التأكيد والإلغاء */}
        <div className="flex items-center gap-3 pt-1">
          <Button
            type="button"
            size="md"
            disabled={isSubmitting}
            onClick={() => onConfirm(pkg)}
            className="flex-1 !rounded-xl !bg-primary-blue !text-white hover:opacity-95 font-bold gap-2"
          >
            <BadgeCheck className="w-4 h-4 shrink-0" />
            <span>{isSubmitting ? "جاري الدفع..." : "تأكيد الدفع"}</span>
          </Button>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-5 h-[44px] rounded-xl bg-surface text-text-primary hover:bg-border-subtle font-sans text-xs sm:text-sm font-bold transition-colors cursor-pointer disabled:opacity-50"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}
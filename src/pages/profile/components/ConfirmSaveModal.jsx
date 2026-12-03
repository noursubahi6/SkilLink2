import { CheckCircle2, Info, X, Check } from "lucide-react";
import Button from "../../../components/ui/Button";

export default function ConfirmSaveModal({
  isOpen,
  onClose,
  onConfirm,
  offeredSkills = [],
  isSaving = false,
}) {
  if (!isOpen) return null;

  const offeredNames = offeredSkills.map((s) => `«${s.title}»`).join(" • ");

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div className="bg-surface-elevated border border-border-subtle rounded-[20px] w-full max-w-[460px] p-6 sm:p-7 relative shadow-xl flex flex-col items-center text-center gap-4">
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          className="absolute top-4 left-4 w-8 h-8 rounded-full bg-surface text-text-muted hover:text-primary-blue flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-12 h-12 rounded-full bg-secondary-blue/20 text-primary-blue flex items-center justify-center mt-1">
          <CheckCircle2 className="w-6 h-6" />
        </div>

        <div>
          <h3 className="font-heading text-xl font-bold text-primary-blue m-0">
            تأكيد حفظ التغييرات
          </h3>
          <p className="font-sans text-xs sm:text-sm text-text-secondary m-0 mt-1.5 leading-relaxed">
            هل أنت متأكد من حفظ التعديلات الجديدة على ملفك الشخصي؟ سيتم تحديث
            معلوماتك ومهاراتك المعروضة للأعضاء فوراً.
          </p>
        </div>

        <div className="w-full rounded-xl bg-[#FAF7EC] border border-[#EDE6D3] p-4 text-right flex flex-col gap-2">
          <div className="flex items-center gap-1.5 text-primary-blue font-sans text-xs font-bold">
            <Info className="w-4 h-4 text-golden-yellow shrink-0" />
            <span>ملخص التعديلات التي ستُطبق:</span>
          </div>

          <ul className="m-0 pr-5 flex flex-col gap-1 font-sans text-xs text-text-secondary list-disc marker:text-golden-yellow">
            <li>تحديث النبذة التعريفية وساعات التواجد الأسبوعية</li>
            {offeredNames && <li>تأكيد المهارات المقدّمة: {offeredNames}</li>}
            <li>تحديث قائمة المهارات المرغوب تعلمها</li>
          </ul>
        </div>

        {/* استدعاء كومبوننت Button للأزرار السفلية */}
        <div className="w-full flex items-center gap-3 pt-1">
          <Button
            size="md"
            disabled={isSaving}
            onClick={onConfirm}
            className="flex-1 bg-primary-blue text-white hover:opacity-90"
          >
            <Check className="w-4 h-4" />
            <span>{isSaving ? "جاري الحفظ..." : "نعم، تأكيد الحفظ"}</span>
          </Button>

          <Button
            size="md"
            disabled={isSaving}
            onClick={onClose}
            className="border border-border-subtle bg-surface-elevated text-text-secondary hover:bg-surface"
          >
            متابعة التعديل
          </Button>
        </div>
      </div>
    </div>
  );
}
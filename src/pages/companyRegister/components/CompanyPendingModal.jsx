import { useEffect } from "react";
import { Hourglass, Check, X } from "lucide-react";

export default function CompanyPendingModal({
  isOpen,
  onClose,
  onLogout,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="company-pending-title"
      dir="rtl"
      onClick={() => onClose?.()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 py-6 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[540px] rounded-[24px] bg-white px-6 py-8 text-center shadow-[0_20px_50px_rgba(11,45,122,0.22)] sm:px-10 sm:py-9"
      >
        {/* زر الإغلاق (ضرب) */}
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق النافذة"
          className="absolute left-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-[#64748b] transition-colors hover:bg-[#f1f5f9] hover:text-[#0b2d7a]"
        >
          <X className="h-[18px] w-[18px]" strokeWidth={2.2} />
        </button>

        {/* الأيقونة العلوية */}
        <div className="mx-auto mb-4 flex h-[84px] w-[84px] items-center justify-center">
          <div className="relative flex h-[76px] w-[76px] items-center justify-center rounded-full bg-[#eef5fc]">
            <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#e2effb]">
              <Hourglass
                className="h-[26px] w-[26px] text-[#0b2d7a]"
                strokeWidth={2.1}
              />
            </div>

            <span className="-bottom-0.5 -right-0.5 absolute flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 border-white bg-[#f5b82e] text-[#0b2d7a]">
              <Check className="h-[12px] w-[12px]" strokeWidth={3} />
            </span>
          </div>
        </div>

        {/* شارة الحالة */}
        <div className="mb-3.5 flex justify-center">
          <span className="inline-flex items-center rounded-full bg-[#fbd043] px-4 py-1 text-[11px] font-bold text-[#0b2d7a]">
            بانتظار موافقة الإدارة
          </span>
        </div>

        {/* العنوان الرئيسي */}
        <h2
          id="company-pending-title"
          className="mb-2.5 text-[22px] font-extrabold leading-[1.5] text-[#0b2d7a] sm:text-[25px]"
        >
          طلب تسجيل شركتك قيد المراجعة
        </h2>

        {/* الوصف */}
        <p className="mx-auto mb-6 max-w-[430px] text-[12px] font-medium leading-[1.8] text-[#64748b] sm:text-[13px]">
          تم استلام طلب تسجيل شركتك بنجاح. سيقوم فريق إدارة SkillLink بمراجعة
          المعلومات المقدمة، وسيتم إعلامك فور اتخاذ القرار.
        </p>

        {/* البطاقة الزرقاء الداكنة */}
        <div className="mx-auto mb-7 rounded-[16px] bg-[#092b76] px-5 py-4 text-[12px] font-semibold leading-[1.8] text-white sm:px-6 sm:text-[13px]">
          ستتمكن من الوصول إلى لوحة معلومات شركتك وإدارة الموظفين والاستفادة من
          مزايا الباقة بعد اعتماد طلب التسجيل.
        </div>

        {/* زر تسجيل الخروج */}
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex min-w-[145px] items-center justify-center rounded-[10px] border border-[#cbd5e1] bg-white px-6 py-2.5 text-[12px] font-bold text-[#0b2d7a] transition-colors hover:bg-[#f8fafc] active:scale-[0.99]"
        >
          تسجيل الخروج
        </button>
      </div>
    </div>
  );
}
export default function AuthFooter() {
  const linkButtonClass =
    "cursor-pointer bg-transparent border-0 p-0 text-inherit transition-colors duration-200 hover:text-primary-blue active:text-accent-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue";

  return (
    <footer
      className="w-full min-h-[59px] bg-surface-elevated border-t border-gray-100 px-6 md:px-[120px] py-3 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-500"
      dir="rtl"
    >
      <p className="text-center">
        جميع الحقوق محفوظة © منصة مهارة بمهارة 2026
        • مبادرة تكافلية غير ربحية لتبادل المعرفة
      </p>

      <div className="flex items-center justify-center flex-wrap gap-3">
        <button type="button" className={linkButtonClass}>
          ميثاق الأمان والضمان
        </button>

        <span aria-hidden="true">•</span>

        <button type="button" className={linkButtonClass}>
          الشروط والأحكام
        </button>

        <span aria-hidden="true">•</span>

        <button type="button" className={linkButtonClass}>
          مركز الدعم
        </button>
      </div>
    </footer>
  );
}

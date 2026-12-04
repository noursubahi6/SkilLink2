import { Link } from 'react-router-dom';

export default function AuthFooter() {
  return (
    <footer className="w-full min-h-[59px] bg-surface-elevated border-t border-gray-100 px-6 md:px-[120px] py-3 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-500" dir="rtl">
      {/* حقوق النشر في اليمين */}
      <p>
        جميع الحقوق محفوظة © منصة مهارة بمهارة 2026 • مبادرة تكافلية غير ربحية لتبادل المعرفة
      </p>

      {/* الروابط في اليسار */}
      <div className="flex items-center gap-3">
        <Link to="/safety" className="hover:text-gray-800 transition-colors">
          ميثاق الأمان والضمان
        </Link>
        <span>•</span>
        <Link to="/terms" className="hover:text-gray-800 transition-colors">
          الشروط والأحكام
        </Link>
        <span>•</span>
        <Link to="/support" className="hover:text-gray-800 transition-colors">
          مركز الدعم
        </Link>
      </div>
    </footer>
  );
}
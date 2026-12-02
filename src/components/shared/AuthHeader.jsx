import { Link } from 'react-router-dom';
import logo from '../../assets/logo.svg';

export default function AuthHeader() {
  return (
    <header className="w-full h-[80px] bg-white border-b border-gray-100 px-6 md:px-[120px] py-[12px] flex items-center justify-between" dir="rtl">
      {/* الشعار في اليمين */}
      <Link to="/" className="flex items-center">
        <img src={logo} alt="Skillink" className="h-10 w-auto" />
      </Link>

      {/* زر العودة للرئيسية في اليسار */}
      <Link
        to="/"
        className="flex items-center gap-2 text-sm font-medium text-[#1E3A8A] hover:opacity-80 transition-opacity"
      >
        <span>العودة للرئيسية</span>
        <span aria-hidden="true">←</span>
      </Link>
    </header>
  );
}
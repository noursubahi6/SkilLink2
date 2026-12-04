import { Outlet } from "react-router-dom";
import Header from "../shared/Header";
import AuthFooter from "../shared/AuthFooter";

export default function AuthLayout() {
  return (
    <div dir="rtl" className="min-h-screen flex flex-col bg-bg-neutral text-text-primary">
      {/* نفس الهيدر الرئيسي تماماً */}
      <Header />

      {/* محتوى صفحة تسجيل الدخول أو إنشاء الحساب */}
      <main className="flex-1 pt-[84px] lg:pt-[100px] flex flex-col justify-center">
        <Outlet />
      </main>

      {/* الفوتر المختلف الخاص بصفحات المصادقة */}
      <AuthFooter />
    </div>
  );
}
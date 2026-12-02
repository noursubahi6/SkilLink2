import { Link, Outlet } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import logo from "../assets/Logo.svg";

export default function AuthLayout({ children }) {
  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col justify-between"
      style={{
        backgroundColor: "var(--bg-neutral)",
        color: "var(--text-primary)",
      }}
    >
      {/* الهيدر المصغّر */}
      <header
        className="w-full"
        style={{
          backgroundColor: "var(--surface-elevated)",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <div
          className="skillink-container flex items-center justify-between"
          style={{ paddingBlock: "var(--space-sm)" }}
        >
          <Link to="/" aria-label="العودة إلى الرئيسية" className="shrink-0">
            <img
              src={logo}
              alt="SKILLINK - مهارة بمهارة"
              style={{ width: "48px", height: "68.57px", objectFit: "contain" }}
            />
          </Link>

          <Link
            to="/"
            className="inline-flex items-center font-bold text-sm transition-opacity duration-150 hover:opacity-80"
            style={{
              color: "var(--primary-blue)",
              gap: "var(--space-sm)",
            }}
          >
            <span>العودة للرئيسية</span>
            <ArrowLeft size={18} />
          </Link>
        </div>
      </header>

      {/* محتوى الصفحة */}
      <main
        className="flex-1 flex items-center justify-center w-full"
        style={{
          paddingInline: "var(--container-padding-x)",
          paddingBlock: "var(--space-2xl)",
        }}
      >
        {children || <Outlet />}
      </main>

      {/* الفوتر المصغّر */}
      <footer
        className="w-full text-xs"
        style={{
          backgroundColor: "var(--surface-elevated)",
          borderTop: "1px solid var(--border-subtle)",
          color: "var(--text-muted)",
        }}
      >
        <div
          className="skillink-container flex flex-col sm:flex-row items-center justify-between text-center sm:text-start"
          style={{
            paddingBlock: "var(--space-md)",
            gap: "var(--space-md)",
          }}
        >
          <p className="m-0">
            جميع الحقوق محفوظة © منصة مهارة بمهارة 2026 • مبادرة تكافلية غير ربحية لتبادل المعرفة
          </p>

          <nav
            aria-label="روابط سريعة"
            className="flex flex-wrap items-center justify-center"
            style={{ gap: "var(--space-sm)" }}
          >
            <Link
              to="/safety"
              className="transition-colors hover:opacity-80"
              style={{ color: "var(--text-secondary)" }}
            >
              ميثاق الأمان والضمان
            </Link>
            <span aria-hidden="true">•</span>
            <Link
              to="/terms"
              className="transition-colors hover:opacity-80"
              style={{ color: "var(--text-secondary)" }}
            >
              الشروط والأحكام
            </Link>
            <span aria-hidden="true">•</span>
            <Link
              to="/support"
              className="transition-colors hover:opacity-80"
              style={{ color: "var(--text-secondary)" }}
            >
              مركز الدعم
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
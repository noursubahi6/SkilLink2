import { useState } from "react";
import { Menu, X } from "lucide-react";
import HeaderLogo from "./header/HeaderLogo";
import HeaderNav from "./header/HeaderNav";
import HeaderActions from "./header/HeaderActions";
import HeaderMobileMenu from "./header/HeaderMobileMenu";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header
      dir="rtl"
      className="sticky top-0 z-50 w-full transition-colors duration-200"
      style={{
        backgroundColor: "var(--surface-elevated)",
        borderBottom: "1px solid var(--border-subtle)",
        boxShadow: "0 2px 10px rgba(55, 48, 170, 0.04)",
      }}
    >
      <div
        className="skillink-container flex items-center justify-between"
        style={{
          minHeight: "var(--space-3xl)",
          paddingBlock: "var(--space-sm)",
          gap: "var(--space-md)",
        }}
      >
        {/* الجهة اليمنى: اللوغو + روابط التنقل */}
        <div
          className="flex items-center"
          style={{ gap: "var(--space-2xl)" }}
        >
          <HeaderLogo onClick={closeMobileMenu} />
          <HeaderNav />
        </div>

        {/* الجهة اليسرى: أزرار الإجراءات */}
        <HeaderActions />

        {/* زر فتح/إغلاق القائمة للموبايل */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          className="inline-flex lg:hidden items-center justify-center rounded-lg transition-colors duration-150 cursor-pointer"
          style={{
            color: "var(--primary-blue)",
            border: "1px solid var(--border-subtle)",
            padding: "var(--space-sm)",
          }}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <HeaderMobileMenu isOpen={mobileMenuOpen} onClose={closeMobileMenu} />
    </header>
  );
}
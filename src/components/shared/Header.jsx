
import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import { NAV_LINKS } from "../../constants/navLinks";
import { useThemeStore } from "../../store/useThemeStore";
import {
  useAuthStore,
  selectIsLoggedIn,
  selectUserRole,
} from "../../store/useAuthStore";

import { useLogout } from "../../hooks/auth/useLogout";
import SkillLinkIcon from "../ui/SkillLinkIcon";
import logo from "../../assets/logo.svg";

export default function Header() {
  const { theme, toggleTheme } = useThemeStore();

  const isLoggedIn = useAuthStore(selectIsLoggedIn);
  const role = useAuthStore(selectUserRole);

  const isCompany = isLoggedIn && role === "COMPANY";
  const isAdmin = isLoggedIn && role === "ADMIN";
  const isCustomer = isLoggedIn && role === "USER";

  const { mutate: logout, isPending: isLoggingOut } = useLogout();

  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const profileMenuRef = useRef(null);

  // تحديد الصفحة الحالية
  const isLoginPage = location.pathname === "/login";
  const isRegisterPage = location.pathname === "/register";

  // تحديد وجهة لوحة التحكم حسب نوع الحساب
  const dashboardPath = isCompany
    ? "/company/dashboard"
    : isAdmin
      ? "/admin"
      : "/dashboard";

  const dashboardLabel = isCompany
    ? "إدارة الشركة"
    : isAdmin
      ? "لوحة الإدارة"
      : "لوحتي";

  // إغلاق القوائم عند تغيير الصفحة
  useEffect(() => {
    setProfileMenuOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // إغلاق قائمة البروفايل عند الضغط خارجها
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // تسجيل الخروج
  const handleLogout = () => {
    setProfileMenuOpen(false);
    setMobileMenuOpen(false);
    logout();
  };

  // تحديد الروابط حسب نوع الحساب
  const visibleLinks = isCompany || isAdmin
    ? NAV_LINKS.filter((link) => link.path === "/")
    : NAV_LINKS.filter(
        (link) => !(link.guestOnly && isLoggedIn)
      );

  // تنسيق أزرار الدخول وإنشاء الحساب للشاشات الكبيرة
  const authButtonBase =
    "h-[44px] rounded-[10px] inline-flex items-center justify-center text-sm font-bold border transition-all duration-200 whitespace-nowrap";

  const authButtonActive =
    "bg-primary-blue !text-white border-primary-blue";

  const authButtonIdle =
    "bg-surface-elevated !text-primary-blue border-border-subtle hover:border-primary-blue/40 hover:bg-primary-blue/5";

  const loginButtonClass = `${authButtonBase} px-5 ${
    isLoginPage ? authButtonActive : authButtonIdle
  }`;

  const registerButtonClass = `${authButtonBase} px-6 ${
    isRegisterPage ? authButtonActive : authButtonIdle
  }`;

  // تنسيق أزرار الموبايل
  const mobileAuthBase =
    "flex-1 h-[42px] rounded-[10px] inline-flex items-center justify-center text-sm font-bold border transition-all duration-200";

  return (
    <header className="fixed top-0 inset-x-0 z-50 w-full bg-surface-elevated border-b border-border-subtle shadow-md transition-colors duration-200">

      <div className="skillink-container h-[84px] lg:h-[100px] flex items-center justify-between gap-4">

        {/* القسم الأيمن: اللوغو + روابط التنقل */}
        <div className="flex items-center gap-8 xl:gap-10">

          <Link to="/" className="shrink-0 flex items-center">
            <img
              src={logo}
              alt="Skil-Link"
              className="h-11 lg:h-12 w-auto object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-7 font-bold">
            {visibleLinks.map((link) => (
              <NavLink
                key={link.id}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `relative py-1.5 text-[13px] xl:text-sm whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-primary-blue font-bold after:content-[""] after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[2px] after:bg-primary-blue after:rounded-full'
                      : "text-text-muted font-medium hover:text-primary-blue"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* القسم الأيسر للشاشات الكبيرة */}
        <div className="hidden lg:flex items-center gap-3.5">

          {isLoggedIn ? (
            <>
              {/* زر إدارة الشركة */}
              
              {isCompany && (
                <NavLink
                  to="/company/dashboard"
                  className={({ isActive }) =>
                    `relative py-1.5 text-[13px] xl:text-sm whitespace-nowrap transition-colors duration-200 font-bold ${
                      isActive
                        ? 'text-primary-blue after:content-[""] after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[2px] after:bg-primary-blue after:rounded-full'
                        : "text-text-muted hover:text-primary-blue"
                    }`
                  }
                >
                  إدارة الشركة
                </NavLink>
              )}


              {/* أيقونة الإشعارات */}
              <button
                type="button"
                aria-label="الإشعارات"
                className="relative w-11 h-11 rounded-2xl flex items-center justify-center text-primary-blue hover:bg-secondary-blue/15 transition-colors cursor-pointer shrink-0"
              >
                <SkillLinkIcon
                  name="Bell"
                  size={20}
                  strokeWidth={2}
                />
                <span className="w-2 h-2 rounded-full bg-golden-yellow absolute top-2.5 right-2.5" />
              </button>

              {/* زر تبديل الثيم */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="تبديل الوضع الليلي والنهاري"
                className="w-11 h-11 rounded-2xl flex items-center justify-center bg-secondary-blue/25 text-primary-blue hover:bg-secondary-blue/40 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer shrink-0"
              >
                <SkillLinkIcon
                  name={theme === "light" ? "Sun" : "Moon"}
                  size={20}
                  strokeWidth={2}
                />
              </button>

              {/* أيقونة الشخص والقائمة المنسدلة */}
              <div className="relative" ref={profileMenuRef}>

                <button
                  type="button"
                  onClick={() =>
                    setProfileMenuOpen((prev) => !prev)
                  }
                  aria-label="قائمة الملف الشخصي"
                  aria-expanded={profileMenuOpen}
                  className="w-11 h-11 rounded-2xl flex items-center justify-center bg-secondary-blue/25 text-primary-blue hover:bg-secondary-blue/40 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer shrink-0"
                >
                  <SkillLinkIcon
                    name="User"
                    size={20}
                    strokeWidth={2}
                  />
                </button>

                {profileMenuOpen && (
                  <div className="absolute left-0 mt-2.5 w-48 bg-surface-elevated border border-border-subtle rounded-2xl shadow-lg py-2 z-50 flex flex-col">

                    <Link
                      to={dashboardPath}
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-text-primary hover:bg-surface hover:text-primary-blue transition-colors"
                    >
                      <SkillLinkIcon
                        name="LayoutDashboard"
                        size={16}
                        strokeWidth={2}
                      />
                      <span>{dashboardLabel}</span>
                    </Link>

                    {/* الملف الشخصي للعميل فقط */}
                    {isCustomer && (
                      <Link
                        to="/profile"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-text-primary hover:bg-surface hover:text-primary-blue transition-colors"
                      >
                        <SkillLinkIcon
                          name="User"
                          size={16}
                          strokeWidth={2}
                        />
                        <span>الملف الشخصي</span>
                      </Link>
                    )}

                    <div className="my-1 border-t border-border-subtle" />

                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-error hover:bg-error/10 transition-colors cursor-pointer text-right disabled:opacity-60"
                    >
                      <SkillLinkIcon
                        name="LogOut"
                        size={16}
                        strokeWidth={2}
                      />
                      <span>
                        {isLoggingOut
                          ? "جاري الخروج..."
                          : "تسجيل الخروج"}
                      </span>
                    </button>

                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              {/* زر تبديل الثيم */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="تبديل الوضع الليلي والنهاري"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-primary-blue/10 text-primary-blue hover:bg-primary-blue/20 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <SkillLinkIcon
                  name={theme === "light" ? "Sun" : "Moon"}
                  size={20}
                  strokeWidth={2}
                />
              </button>

              {/* أزرار تسجيل الدخول وإنشاء الحساب */}
              <div className="flex items-center gap-3 xl:gap-4">
                <Link
                  to="/login"
                  className={loginButtonClass}
                >
                  تسجيل الدخول
                </Link>

                <Link
                  to="/register"
                  className={registerButtonClass}
                >
                  إنشاء حساب
                </Link>
              </div>
            </>
          )}
        </div>

        {/* أزرار الموبايل والتابلت */}
        <div className="flex lg:hidden items-center gap-2">

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="تبديل الوضع الليلي والنهاري"
            className="w-9 h-9 rounded-xl flex items-center justify-center bg-secondary-blue/25 text-primary-blue hover:bg-secondary-blue/40 transition-colors cursor-pointer"
          >
            <SkillLinkIcon
              name={theme === "light" ? "Sun" : "Moon"}
              size={19}
              strokeWidth={2}
            />
          </button>

          <button
            type="button"
            onClick={() =>
              setMobileMenuOpen((prev) => !prev)
            }
            aria-label="القائمة"
            aria-expanded={mobileMenuOpen}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-primary-blue hover:bg-surface transition-colors cursor-pointer"
          >
            <SkillLinkIcon
              name={mobileMenuOpen ? "X" : "Menu"}
              size={24}
              strokeWidth={2}
            />
          </button>
        </div>
      </div>

      {/* القائمة المنسدلة للموبايل والتابلت */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-elevated border-b border-border-subtle shadow-lg">

          <div className="skillink-container py-5 flex flex-col gap-4">

            <nav className="flex flex-col gap-2">
              {visibleLinks.map((link) => (
                <NavLink
                  key={link.id}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-primary-blue/10 text-primary-blue"
                        : "text-text-secondary hover:bg-surface"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {isLoggedIn ? (
              <div className="pt-3 border-t border-border-subtle flex flex-col gap-2">

                {/* إدارة الشركة أو لوحة العميل أو الأدمن */}
                <Link
                  to={dashboardPath}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-semibold text-primary-blue hover:bg-surface flex items-center gap-2"
                >
                  <SkillLinkIcon
                    name="LayoutDashboard"
                    size={18}
                    strokeWidth={2}
                  />
                  <span>{dashboardLabel}</span>
                </Link>

                {/* الملف الشخصي للعميل فقط */}
                {isCustomer && (
                  <Link
                    to="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm font-semibold text-primary-blue hover:bg-surface flex items-center gap-2"
                  >
                    <SkillLinkIcon
                      name="User"
                      size={18}
                      strokeWidth={2}
                    />
                    <span>الملف الشخصي</span>
                  </Link>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="px-3 py-2 rounded-lg text-sm font-semibold text-error hover:bg-error/10 flex items-center gap-2 cursor-pointer text-right disabled:opacity-60"
                >
                  <SkillLinkIcon
                    name="LogOut"
                    size={18}
                    strokeWidth={2}
                  />
                  <span>
                    {isLoggingOut
                      ? "جاري الخروج..."
                      : "تسجيل الخروج"}
                  </span>
                </button>

              </div>
            ) : (
              <div className="pt-3 border-t border-border-subtle flex items-center gap-3">

                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`${mobileAuthBase} ${
                    isLoginPage
                      ? "bg-primary-blue !text-white border-primary-blue"
                      : "bg-surface-elevated !text-primary-blue border-border-subtle"
                  }`}
                >
                  تسجيل الدخول
                </Link>

                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`${mobileAuthBase} ${
                    isRegisterPage
                      ? "bg-primary-blue !text-white border-primary-blue"
                      : "bg-surface-elevated !text-primary-blue border-border-subtle"
                  }`}
                >
                  إنشاء حساب
                </Link>

              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

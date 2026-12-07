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
import logo from "../../assets/logo.png";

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

  // تحديد مسار وعنوان لوحة التحكم حسب الدور
<<<<<<< HEAD
  const dashboardPath = isAdmin
    ? "/admin"
    : isCompany
      ? "/company/dashboard"
      : "/dashboard";
=======
  const dashboardPath = isAdmin ? "/admin" : isCompany ? "/company/dashboard" : "/dashboard";
>>>>>>> 7586a44 (feat: update favicon, hours bank routing, target audience colors, and company access)

  const dashboardLabel = isAdmin
    ? "لوحة الأدمن"
    : isCompany
      ? "إدارة الشركة"
      : "لوحة التحكم";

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

<<<<<<< HEAD
  // إظهار روابط التنقل للعميل والشركة وإخفاء الروابط الخاصة بالزوار عند تسجيل الدخول
=======
  // إظهار روابط التنقل للعميل والشركة
>>>>>>> 7586a44 (feat: update favicon, hours bank routing, target audience colors, and company access)
  const visibleLinks = isAdmin
    ? NAV_LINKS.filter((link) => link.path === "/")
    : NAV_LINKS.filter((link) => !(link.guestOnly && isLoggedIn));

  // تنسيق أزرار الدخول وإنشاء الحساب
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

  const mobileAuthBase =
    "flex-1 h-[42px] rounded-[10px] inline-flex items-center justify-center text-sm font-bold border transition-all duration-200";

  return (
    <header className="fixed top-0 inset-x-0 z-50 w-full bg-surface-elevated border-b border-border-subtle shadow-md transition-colors duration-200">
      <div className="skillink-container h-[84px] lg:h-[100px] flex items-center justify-between gap-4">
        {/* اللوغو وروابط التنقل */}
        <div className="flex items-center gap-8 xl:gap-10">
          <Link to="/" className="shrink-0 flex items-center">
<<<<<<< HEAD

            <img
              src={logo}
              alt="Skil-Link"
              className="h-auto lg:h-12 w-auto object-contain"
            />

            <img src={logo} alt="Skil-Link" className="h-12 lg:h-auto w-20 object-contain" /></Link>
=======
            <img src={logo} alt="Skil-Link" className="h-12 lg:h-auto w-20 object-contain" />
          </Link>
>>>>>>> 7586a44 (feat: update favicon, hours bank routing, target audience colors, and company access)

          <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
            {visibleLinks.map((link) => (
              <NavLink
                key={link.id}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `relative py-1.5 font-sans font-bold text-[15px] leading-none tracking-normal text-right text-primary-blue whitespace-nowrap transition-opacity duration-200 ${
                    isActive
                      ? 'after:content-[""] after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[2px] after:bg-golden-yellow after:rounded-full'
                      : "hover:opacity-80"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {/* زر إدارة الشركة بجانب روابط التنقل */}
            {isCompany && (
              <NavLink
                to="/company/dashboard"
                className={({ isActive }) =>
                  `relative py-1.5 font-sans font-bold text-[15px] leading-none text-right whitespace-nowrap transition-opacity duration-200 ${
                    isActive
                      ? 'after:content-[""] after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[2px] after:bg-golden-yellow after:rounded-full text-primary-blue'
                      : "text-primary-blue hover:opacity-80"
                  }`
                }
              >
                إدارة الشركة
              </NavLink>
            )}
          </nav>
        </div>

        {/* الأزرار والأيقونات */}
        <div className="hidden lg:flex items-center gap-3.5">
          {isLoggedIn ? (
            <>
<<<<<<< HEAD
              <button
                type="button"
                aria-label="الإشعارات"
                className="relative w-11 h-11 rounded-2xl flex items-center justify-center text-primary-blue hover:bg-secondary-blue/15 transition-colors cursor-pointer shrink-0"
              >
                <SkillLinkIcon name="Bell" size={20} strokeWidth={2} />
                <span className="w-2 h-2 rounded-full bg-golden-yellow absolute top-2.5 right-2.5" />
              </button>

              {/* زر تبديل الثيم */}
=======
              {/* الوضع الليلي والنهاري */}
>>>>>>> 7586a44 (feat: update favicon, hours bank routing, target audience colors, and company access)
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

<<<<<<< HEAD
              {/* أيقونة الشخص والقائمة المنسدلة */}
=======
              {/* الملف الشخصي */}
>>>>>>> 7586a44 (feat: update favicon, hours bank routing, target audience colors, and company access)
              <div className="relative" ref={profileMenuRef}>
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((prev) => !prev)}
                  aria-label="قائمة الملف الشخصي"
                  aria-expanded={profileMenuOpen}
                  className="w-11 h-11 rounded-2xl flex items-center justify-center bg-secondary-blue/25 text-primary-blue hover:bg-secondary-blue/40 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer shrink-0"
                >
                  <SkillLinkIcon name="User" size={20} strokeWidth={2} />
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

                    {/* الملف الشخصي للعميل */}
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
                        {isLoggingOut ? "جاري الخروج..." : "تسجيل الخروج"}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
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

<<<<<<< HEAD
              {/* أزرار تسجيل الدخول وإنشاء الحساب */}
              <div className="flex items-center gap-3 xl:gap-4">
                <Link to="/login" className={loginButtonClass}>
                  تسجيل الدخول
                </Link>

                <Link to="/register" className={registerButtonClass}>
                  إنشاء حساب
                </Link>
              </div>
=======
              <Link to="/login" className={loginButtonClass}>
                تسجيل الدخول
              </Link>

              <Link to="/register" className={registerButtonClass}>
                إنشاء حساب
              </Link>
>>>>>>> 7586a44 (feat: update favicon, hours bank routing, target audience colors, and company access)
            </>
          )}
        </div>

<<<<<<< HEAD
        {/* أزرار الموبايل والتابلت */}
=======
        {/* أزرار الموبايل */}
>>>>>>> 7586a44 (feat: update favicon, hours bank routing, target audience colors, and company access)
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="تبديل الوضع الليلي والنهاري"
            className="w-9 h-9 rounded-xl flex items-center justify-center bg-secondary-blue/25 text-primary-blue hover:bg-secondary-blue/40 transition-colors cursor-pointer"
          >
            <SkillLinkIcon
              name={theme === "light" ? "Sun" : "Moon"}
              size={18}
              strokeWidth={2}
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="القائمة"
            aria-expanded={mobileMenuOpen}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-primary-blue hover:bg-surface transition-colors cursor-pointer"
          >
            <SkillLinkIcon
              name={mobileMenuOpen ? "X" : "Menu"}
              size={20}
              strokeWidth={2}
            />
          </button>
        </div>
      </div>

<<<<<<< HEAD
      {/* القائمة المنسدلة للموبايل والتابلت */}
=======
      {/* قائمة الموبايل */}
>>>>>>> 7586a44 (feat: update favicon, hours bank routing, target audience colors, and company access)
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-elevated border-t border-border-subtle px-4 py-4 space-y-4 shadow-lg">
          <nav className="flex flex-col gap-1">
            {visibleLinks.map((link) => (
              <NavLink
                key={link.id}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                    isActive
                      ? "bg-primary-blue/10 text-primary-blue"
                      : "text-text-primary hover:bg-surface hover:text-primary-blue"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {/* إدارة الشركة في قائمة الموبايل */}
            {isCompany && (
              <NavLink
                to="/company/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                    isActive
                      ? "bg-primary-blue/10 text-primary-blue"
                      : "text-text-primary hover:bg-surface hover:text-primary-blue"
                  }`
                }
              >
                إدارة الشركة
              </NavLink>
            )}
          </nav>

          <div className="pt-3 border-t border-border-subtle">
            {isLoggedIn ? (
              <div className="flex flex-col gap-2">
                <Link
                  to={dashboardPath}
                  onClick={() => setMobileMenuOpen(false)}
<<<<<<< HEAD
                  className="px-3 py-2 rounded-lg text-sm font-semibold text-primary-blue hover:bg-surface flex items-center gap-2"
=======
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-text-primary hover:bg-surface hover:text-primary-blue transition-colors"
>>>>>>> 7586a44 (feat: update favicon, hours bank routing, target audience colors, and company access)
                >
                  <SkillLinkIcon
                    name="LayoutDashboard"
                    size={16}
                    strokeWidth={2}
                  />
                  <span>{dashboardLabel}</span>
                </Link>

                {isCustomer && (
                  <Link
                    to="/profile"
                    onClick={() => setMobileMenuOpen(false)}
<<<<<<< HEAD
                    className="px-3 py-2 rounded-lg text-sm font-semibold text-primary-blue hover:bg-surface flex items-center gap-2"
=======
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-text-primary hover:bg-surface hover:text-primary-blue transition-colors"
>>>>>>> 7586a44 (feat: update favicon, hours bank routing, target audience colors, and company access)
                  >
                    <SkillLinkIcon name="User" size={16} strokeWidth={2} />
                    <span>الملف الشخصي</span>
                  </Link>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="px-3 py-2 rounded-lg text-sm font-semibold text-error hover:bg-error/10 flex items-center gap-2 cursor-pointer text-right disabled:opacity-60"
                >
                  <SkillLinkIcon name="LogOut" size={16} strokeWidth={2} />
                  <span>
                    {isLoggingOut ? "جاري الخروج..." : "تسجيل الخروج"}
                  </span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
<<<<<<< HEAD
                  className={`${mobileAuthBase} ${
                    isLoginPage ? authButtonActive : authButtonIdle
                  }`}
=======
                  className={`${mobileAuthBase} ${isLoginPage ? authButtonActive : authButtonIdle}`}
>>>>>>> 7586a44 (feat: update favicon, hours bank routing, target audience colors, and company access)
                >
                  تسجيل الدخول
                </Link>

                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
<<<<<<< HEAD
                  className={`${mobileAuthBase} ${
                    isRegisterPage ? authButtonActive : authButtonIdle
                  }`}
=======
                  className={`${mobileAuthBase} ${isRegisterPage ? authButtonActive : authButtonIdle}`}
>>>>>>> 7586a44 (feat: update favicon, hours bank routing, target audience colors, and company access)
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
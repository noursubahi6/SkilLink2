import  { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../../constants/navLinks';
import { useThemeStore } from '../../store/useThemeStore';
import Button from '../ui/Button';
import SkillLinkIcon from '../ui/SkillLinkIcon';
import logo from '../../assets/logo.svg';

export default function Header() {
  const { theme, toggleTheme } = useThemeStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 w-full bg-surface-elevated border-b border-border-subtle shadow-[0_4px_20px_-4px_rgba(11,45,122,0.08)] transition-colors duration-200">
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

          <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.id}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `relative py-1.5 text-[13px] xl:text-sm whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-primary-blue font-bold after:content-[""] after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[2px] after:bg-primary-blue after:rounded-full'
                      : 'text-text-muted font-medium hover:text-primary-blue'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* القسم الأيسر: أيقونة الثيم + تسجيل الدخول + إنشاء حساب */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-6">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="تبديل الوضع الليلي والنهاري"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-primary-blue/10 text-primary-blue hover:bg-primary-blue/20 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <SkillLinkIcon
              name={theme === 'light' ? 'Sun' : 'Moon'}
              size={20}
              strokeWidth={2}
            />
          </button>

          <div className="flex items-center gap-3 xl:gap-4">
            <Link
              to="/login"
              className="h-[44px] px-5 rounded-[10px] inline-flex items-center justify-center text-sm font-bold text-primary-blue border border-border-subtle hover:border-primary-blue/40 hover:bg-primary-blue/10 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
            >
              تسجيل الدخول
            </Link>

            <Button
              to="/register"
              variant="primary"
              size="md"
              className="h-[44px] px-6 rounded-[10px] font-bold hover:brightness-90 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md transition-all duration-200 whitespace-nowrap"
            >
              إنشاء حساب
            </Button>
          </div>
        </div>

        {/* أزرار الموبايل والتابلت */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="تبديل الوضع الليلي والنهاري"
            className="w-9 h-9 rounded-full flex items-center justify-center bg-primary-blue/10 text-primary-blue hover:bg-primary-blue/20 transition-colors cursor-pointer"
          >
            <SkillLinkIcon
              name={theme === 'light' ? 'Sun' : 'Moon'}
              size={20}
              strokeWidth={2}
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="القائمة"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-primary-blue hover:bg-surface transition-colors cursor-pointer"
          >
            <SkillLinkIcon
              name={mobileMenuOpen ? 'X' : 'Menu'}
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
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.id}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-primary-blue/10 text-primary-blue'
                        : 'text-text-secondary hover:bg-surface'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="pt-3 border-t border-border-subtle flex items-center gap-3">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 h-[42px] rounded-[10px] inline-flex items-center justify-center text-sm font-bold text-primary-blue border border-border-subtle hover:bg-primary-blue/10 transition-colors"
              >
                تسجيل الدخول
              </Link>
              <Button
                to="/register"
                variant="primary"
                size="md"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 justify-center font-bold"
              >
                إنشاء حساب
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
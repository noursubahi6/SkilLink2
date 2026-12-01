import React from 'react';
import { Link } from 'react-router-dom';
import {
  FOOTER_PLATFORM_LINKS,
  FOOTER_SUPPORT_LINKS,
  FOOTER_CONTACT_ITEMS,
} from '../../constants/navLinks';
import SkillLinkIcon from '../ui/SkillLinkIcon';
import logo from '../../assets/logo.svg';

const SOCIAL_LINKS = [
  { id: 'instagram', name: 'Instagram', href: '#', label: 'إنستغرام' },
  { id: 'facebook', name: 'Facebook', href: '#', label: 'فيسبوك' },
  { id: 'youtube', name: 'Youtube', href: '#', label: 'يوتيوب' },
  { id: 'x', name: 'XSocial', href: '#', label: 'منصة X' },
];

export default function Footer() {
  return (
    <footer className="w-full bg-primary-blue text-white mt-auto border-t border-white/15 transition-colors duration-200">
      <div className="skillink-container pt-14 pb-12">

        {/* القسم العلوي: 4 أعمدة */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-10">

          {/* العمود 1: بطاقة الشعار مع SKILLINK ورحلتك تبدأ من هنا */}
          <div className="lg:col-span-3 flex flex-col items-start gap-4">
            <Link
              to="/"
              className="bg-white rounded-2xl px-4 py-2.5 inline-flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={logo}
                alt="Skil-Link"
                className="h-10 w-auto object-contain shrink-0"
              />
              <div className="flex flex-col items-start leading-tight">
                <span
                  dir="ltr"
                  className="text-xl font-extrabold tracking-wide text-[#0B2D7A]"
                >
                  SKILLINK
                </span>
                <span className="text-[11px] font-semibold text-[#0B2D7A]/85">
                  رحلتك تبدأ من هنا
                </span>
              </div>
            </Link>

            <p className="text-xs leading-relaxed text-white/85 max-w-[230px]">
              مهارات تُبادل، وخبرات تُشارك بنظام ساعة بساعة.
            </p>

            <span className="text-xs font-bold text-[#FFC629]">
              مبادرة مجتمعية قائمة على التكافل
            </span>
          </div>

          {/* العمود 2: أقسام المنصة */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-base font-bold text-white">أقسام المنصة</h3>
            <ul className="flex flex-col gap-3">
              {FOOTER_PLATFORM_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.path}
                    className="text-xs text-white/85 hover:text-[#FFC629] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود 3: الدعم والمساندة */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-base font-bold text-white">الدعم والمساندة</h3>
            <ul className="flex flex-col gap-3">
              {FOOTER_SUPPORT_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.path}
                    className="text-xs text-white/85 hover:text-[#FFC629] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود 4: تواصل معنا */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <SkillLinkIcon
                name="Headphones"
                size={18}
                className="text-white/95"
              />
              <h3 className="text-base font-bold text-white">تواصل معنا</h3>
            </div>

            <ul className="flex flex-col gap-3.5">
              {FOOTER_CONTACT_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    target={item.id === 'website' ? '_blank' : undefined}
                    rel={item.id === 'website' ? 'noreferrer' : undefined}
                    className="flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-7 h-7 rounded-md bg-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                        style={{ color: item.iconColor }}
                      >
                        <SkillLinkIcon
                          name={item.icon}
                          size={15}
                          strokeWidth={2.3}
                        />
                      </span>
                      <span className="text-xs font-medium text-white/90 group-hover:text-white">
                        {item.label}
                      </span>
                    </div>

                    <span
                      dir="ltr"
                      className="text-[11px] text-white/80 group-hover:text-[#FFC629] transition-colors truncate"
                    >
                      {item.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* القسم السفلي: الحقوق وأيقونات التواصل */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/80 text-center sm:text-right">
            جميع الحقوق محفوظة © منصة مهارة بمهارة 2026. مبادرة لا تهدف للربح المالي المباشر.
          </p>

          <div className="flex items-center gap-4">


            <div className="flex items-center gap-3.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  aria-label={social.label}
                  className="text-white/90 hover:text-[#FFC629] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <SkillLinkIcon name={social.name} size={18} strokeWidth={1.8} />
                </a>
              ))}
            </div>
             <span className="text-xs text-[#FFC629]git add .">
              المجتمع التكافلي العربي المعرفي
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
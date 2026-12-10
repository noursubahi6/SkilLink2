
import { Link } from "react-router-dom";
import {
  FOOTER_PLATFORM_LINKS,
  FOOTER_SUPPORT_LINKS,
  FOOTER_CONTACT_ITEMS,
} from "../../constants/navLinks";

import SkillLinkIcon from "../ui/SkillLinkIcon";
import logoo from "../../assets/Frame 2147225715.png";

const SOCIAL_LINKS = [
  { id: "x", name: "XSocial", label: "منصة X" },
  { id: "instagram", name: "Instagram", label: "إنستغرام" },
  { id: "facebook", name: "Facebook", label: "فيسبوك" },
  { id: "youtube", name: "Youtube", label: "يوتيوب" },
];

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      dir="rtl"
      className="w-full bg-primary-blue text-white mt-auto border-t border-white/15 transition-colors duration-200"
    >
      <div className="skillink-container pt-10 sm:pt-14 pb-8 sm:pb-10">

        {/* القسم العلوي: 4 أعمدة */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 pb-8 sm:pb-10">

          {/* العمود 1: الشعار */}
          <div className="lg:col-span-3 flex flex-col items-center sm:items-start text-center sm:text-right gap-3.5">

            <Link
              to="/"
              onClick={scrollToTop}
              className="inline-flex items-center justify-center sm:justify-start"
            >
              <img
                src={logoo}
                alt="Skillink"
                className="block h-[38px] w-auto max-w-[155px] object-contain object-right"
              />
            </Link>

            <p className="text-xs leading-relaxed text-white/85 max-w-[230px] m-0">
              مهارات تُبادل، وخبرات تُشارك بنظام ساعة بساعة.
            </p>

            <span className="text-xs font-bold text-golden-yellow">
              مبادرة مجتمعية قائمة على التكافل
            </span>
          </div>

          {/* العمود 2: أقسام المنصة */}
          <div className="lg:col-span-3 flex flex-col items-center sm:items-start text-center sm:text-right gap-3.5">

            <h3 className="text-sm sm:text-base font-bold text-white m-0">
              أقسام المنصة
            </h3>

            <ul className="flex flex-col gap-2.5 m-0 p-0 list-none">
              {FOOTER_PLATFORM_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.path}
                    className="text-xs text-white/85 hover:text-golden-yellow transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود 3: الدعم والمساندة */}
          <div className="lg:col-span-3 flex flex-col items-center sm:items-start text-center sm:text-right gap-3.5">

            <h3 className="text-sm sm:text-base font-bold text-white m-0">
              الدعم والمساندة
            </h3>

            <ul className="flex flex-col gap-2.5 m-0 p-0 list-none">
              {FOOTER_SUPPORT_LINKS.map((link) => (
                <li key={link.id}>
                  {link.isExternal || link.path?.startsWith("/#") ? (
                    <a
                      href={link.path}
                      className="text-xs text-white/85 hover:text-golden-yellow transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <span className="text-xs text-white/75 cursor-default">
                      {link.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* العمود 4: تواصل معنا */}
          <div className="lg:col-span-3 flex flex-col items-center sm:items-start gap-4">

            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-white m-0">
                تواصل معنا
              </h3>
            </div>

            <ul className="w-full max-w-[280px] flex flex-col gap-[18px] m-0 p-0 list-none">
              {FOOTER_CONTACT_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={item.id === "website" ? scrollToTop : undefined}
                    className="flex items-center justify-between gap-2 group"
                  >
                    <div className="flex items-center gap-2 shrink-0">

                      <span className="w-7 h-7 rounded-md bg-white flex items-center justify-center shrink-0 text-primary-blue group-hover:scale-105 transition-transform">
                        <SkillLinkIcon
                          name={item.icon}
                          size={14}
                          strokeWidth={2.3}
                        />
                      </span>

                      <span className="text-xs font-medium text-golden-yellow group-hover:text-golden-yellow/80">
                        {item.label}
                      </span>
                    </div>

                    <span
                      dir="ltr"
                      className="text-xs font-medium text-white/90 group-hover:text-golden-yellow transition-colors"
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
        <div className="pt-6 border-t border-white/15 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-[11px] sm:text-xs text-white/85 text-center md:text-right m-0">
            جميع الحقوق محفوظة © منصة مهارة بمهارة 2026. مبادرة لا تهدف للربح المالي المباشر.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">

            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map((social) => (
                <button
                  key={social.id}
                  type="button"
                  onClick={scrollToTop}
                  aria-label={social.label}
                  className="bg-transparent border-0 p-0 text-white/90 hover:text-golden-yellow hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <SkillLinkIcon
                    name={social.name}
                    size={17}
                    strokeWidth={1.8}
                  />
                </button>
              ))}
            </div>

            <span className="text-xs font-medium text-golden-yellow">
              المجتمع التكافلي العربي المعرفي
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}

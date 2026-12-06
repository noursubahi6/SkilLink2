import { Check } from "lucide-react";

function PillarCard({ icon: Icon, title, description, badgeText }) {
  return (
    <article
      dir="rtl"
      className="bg-[#FFFFFF] dark:bg-surface-elevated rounded-[16px] p-[32px] min-h-[347px] flex flex-col justify-between gap-[12px] shadow-[0_4px_16px_0_rgba(23,43,77,0.40)] transition-all duration-200 hover:-translate-y-1 text-right"
    >
      <div className="flex flex-col gap-[12px]">
        {/* مربع الأيقونة الكحلي */}
        <div className="w-[56px] h-[56px] rounded-[12px] bg-[#0B2D7A] text-white flex items-center justify-center mb-2 shrink-0">
          {Icon && <Icon className="w-6 h-6" />}
        </div>

        {/* عنوان البطاقة: Cairo 700, 20px, line-height 100%, #0B2D7A 80% */}
        <h3 className="font-heading font-bold text-[20px] leading-none text-[#0B2D7A]/80 dark:text-primary-blue my-4">
          {title}
        </h3>

        {/* النص الوصفي: Cairo 400, 15px, #4D5F8F */}
        <p className="font-sans font-normal text-[16px] leading-relaxed text-[#4D5F8F] dark:text-text-secondary m-0">
          {description}
        </p>
      </div>

      {/* الشارة السفلية: Padding Top 12px, Gap 8px */}
      <div className="pt-[12px] flex items-center gap-[8px] text-golden-yellow font-sans text-xs font-bold">
        <Check className="w-4 h-4 shrink-0" />
        <span>{badgeText}</span>
      </div>
    </article>
  );
}

export default PillarCard;
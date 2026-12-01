import { Check } from "lucide-react";

function PillarCard({ icon: Icon, title, description, badgeText }) {
  return (
    <article className="bg-surface-elevated border border-border-subtle/80 rounded-[16px] p-[28px] flex flex-col justify-between gap-4 shadow-[5px_5px_5px_rgba(10,45,122,0.2)] hover:shadow-[0_14px_36px_rgba(11,45,122,0.16)] transition-all duration-200 hover:-translate-y-1 text-right">
      <div className="flex flex-col gap-3">
        {/* مربع الأيقونة الكحلي/الأزرق (56x56) */}
        <div className="w-[56px] h-[56px] rounded-xl bg-primary-blue text-white flex items-center justify-center mb-2 shrink-0">
          {Icon && <Icon className="w-6 h-6" />}
        </div>

        {/* عنوان البطاقة H3 */}
        <h3 className="font-heading text-lg sm:text-xl font-bold text-primary-blue leading-snug m-0">
          {title}
        </h3>

        {/* النص الوصفي */}
      <p className="font-sans font-medium text-[15px] leading-relaxed tracking-normal text-text-muted text-right m-0">
  {description}
</p>
      </div>

      {/* الشارة السفلية الصفراء */}
      <div className="pt-3 flex items-center gap-1.5 text-golden-yellow font-sans text-xs font-bold">
        <Check className="w-4 h-4 shrink-0" />
        <span>{badgeText}</span>
      </div>
    </article>
  );
}

export default PillarCard;
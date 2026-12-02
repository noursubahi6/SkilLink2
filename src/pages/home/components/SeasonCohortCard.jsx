import { Users } from "lucide-react";
import Button from "../../../components/ui/Button";

export default function SeasonCohortCard({
  statusText,
  statusColor = "text-primary-blue",
  participantsText,
  title,
  description,
  costText,
  ctaText,
  ctaIcon: CtaIcon,
  ctaTo = "/seasons",
}) {
  return (
    <article className="w-full bg-surface-elevated rounded-[16px] p-6 flex flex-col justify-between gap-5 border border-border-subtle shadow-[0_6px_24px_rgba(55,48,170,0.05)] transition-transform duration-200 hover:-translate-y-1 text-right">
      <div className="flex flex-col gap-3.5">
        {/* 1. الشريط العلوي للكرت: الحالة على اليمين + عدد المشاركين على اليسار */}
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className={`font-sans font-bold ${statusColor}`}>
            {statusText}
          </span>

          <div className="inline-flex items-center gap-1.5 text-text-muted font-sans font-medium">
            <Users className="w-3.5 h-3.5 shrink-0" />
            <span>{participantsText}</span>
          </div>
        </div>

        {/* 2. عنوان الموسم بخط Firjar (font-heading) */}
        <h3 className="font-heading text-lg sm:text-xl font-bold text-text-primary leading-snug m-0">
          {title}
        </h3>

        {/* 3. وصف الموسم */}
        <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-text-secondary m-0">
          {description}
        </p>
      </div>

      {/* 4. الجزء السفلي: كبسولة تكلفة المشاركة + زر الإجراء */}
      <div className="flex flex-col gap-3 pt-1">
        {/* شريط تكلفة المشاركة */}
        <div className="w-full bg-surface/60 border border-border-subtle rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
          <span className="font-sans text-text-muted">تكلفة المشاركة:</span>
          <span className="font-sans font-bold text-text-primary">
            {costText}
          </span>
        </div>

        {/* استدعاء مكون Button الجاهز */}
        <Button
          to={ctaTo}
          size="md"
          className="w-full h-[44px] rounded-[8px] !bg-primary-blue !text-white font-sans text-xs sm:text-sm font-bold hover:opacity-90 gap-2"
        >
          <span>{ctaText}</span>
          {CtaIcon && <CtaIcon className="w-4 h-4 shrink-0" />}
        </Button>
      </div>
    </article>
  );
}
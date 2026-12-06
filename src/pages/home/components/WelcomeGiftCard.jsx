import { Clock, Star, ArrowLeft } from "lucide-react";
import Button from "../../../components/ui/Button";

export default function WelcomeGiftCard() {
  return (
    <div
      dir="rtl"
      className="w-full max-w-[380px] mx-auto lg:mr-auto lg:ml-0 bg-[#FFFFFF] dark:bg-surface-elevated rounded-[24px] p-6 sm:p-7 border border-border-subtle/50 shadow-[0_16px_40px_rgba(11,45,122,0.16)] flex flex-col text-right"
    >
      {/* 1. الشريط العلوي (Height 36px, justify-between) */}
      <div className="flex items-center justify-between gap-2 min-h-[36px]">
        <div className="inline-flex items-center gap-1.5">
          <Star className="w-4 h-4 text-golden-yellow fill-golden-yellow shrink-0" />
          <span className="font-sans text-[14px] font-bold text-[#253047] dark:text-text-primary">
            هدية انضمامك إلينا!
          </span>
        </div>

        {/* دائرة الساعة ذات الإطار السماوي والنقطة الصفراء */}
        <div className="relative w-9 h-9 rounded-full bg-[#EFF6FD] border border-[#7AB8F5] text-golden-yellow flex items-center justify-center shrink-0">
          <Clock className="w-4 h-4" />
          <span className="w-2.5 h-2.5 rounded-full bg-golden-yellow absolute -top-0.5 -right-0.5 ring-2 ring-white" />
        </div>
      </div>

      {/* 2. القسم الأوسط: 02:00 س/د + كبسولة ساعتان مجانيتان (Padding Y ~30px) */}
      <div className="flex items-center justify-between gap-3 py-[28px]">
        <div className="flex items-baseline gap-1.5">
          <span
            dir="ltr"
            className="font-heading text-[42px] sm:text-[46px] font-extrabold text-[#0B2D7A] dark:text-primary-blue leading-none tracking-tight"
          >
            02:00
          </span>
          <span className="font-sans text-xs font-medium text-[#7A7B9B]">
            س/د
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 bg-[#FDF8EC] border border-[#7AB8F5] px-3 py-1 rounded-full shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
          <span className="font-sans text-[11px] font-bold text-golden-yellow">
            ساعتان مجانيتان
          </span>
        </div>
      </div>

      {/* 3. النص التوضيحي للهدية */}
      <p className="font-sans text-xs font-normal leading-relaxed text-[#7A7B9B] dark:text-text-secondary m-0 mb-5">
        رصيد ترحيبي بانتظارك لبدء رحلة تبادل المهارات واكتشاف مواهب جديدة.
      </p>

      {/* 4. الزر السفلي الكحلي */}
      <Button
        to="/discover"
        size="md"
        className="w-full h-[44px] !rounded-xl !bg-[#0B2D7A] !text-white font-sans text-xs font-bold hover:opacity-95 gap-2 shadow-sm"
      >
        <span>اكتشف كيف تستخدم رصيدك</span>
        <ArrowLeft className="w-4 h-4 shrink-0" />
      </Button>
    </div>
  );
}
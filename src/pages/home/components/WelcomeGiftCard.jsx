import { Clock, Star, ArrowLeft } from "lucide-react";
import Button from "../../../components/ui/Button";

export default function WelcomeGiftCard() {
  return (
    <div className="w-full max-w-[360px] mx-auto lg:mr-auto lg:ml-0 bg-surface-elevated rounded-[20px] p-6 border border-border-subtle shadow-[0_12px_32px_rgba(11,45,122,0.08)] flex flex-col gap-5 text-right">
      {/* 1. الشريط العلوي: العنوان مع النجمة على اليمين + أيقونة الساعة الدائرية على اليسار */}
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5">
          <Star className="w-4 h-4 text-golden-yellow fill-golden-yellow shrink-0" />
          <span className="font-sans text-xs sm:text-sm font-bold text-text-primary">
            هدية انضمامك إلينا!
          </span>
        </div>

        <div className="relative w-9 h-9 rounded-full bg-secondary-blue/15 text-primary-blue flex items-center justify-center shrink-0">
          <Clock className="w-4 h-4" />
          <span className="w-2 h-2 rounded-full bg-golden-yellow absolute top-1 right-1" />
        </div>
      </div>

      {/* 2. عرض الرصيد (02:00 س/د) على اليمين + كبسولة "ساعتان مجانيتان" على اليسار */}
      <div className="flex items-center justify-between gap-2 py-1">
        <div className="flex items-baseline gap-1.5">
          <span
            dir="ltr"
            className="font-heading text-4xl sm:text-[42px] font-extrabold text-primary-blue leading-none tracking-tight"
          >
            02:00
          </span>
          <span className="font-sans text-xs font-semibold text-text-muted">
            س/د
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 bg-surface border border-secondary-blue/30 px-3 py-1 rounded-full shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-orange" />
          <span className="font-sans text-[11px] font-bold text-accent-orange">
            ساعتان مجانيتان
          </span>
        </div>
      </div>

      {/* 3. النص التوضيحي للهدية */}
      <p className="font-sans text-xs leading-relaxed text-text-secondary m-0">
        رصيد ترحيبي بانتظارك لبدء رحلة تبادل المهارات واكتشاف مواهب جديدة.
      </p>

      {/* 4. الزر السفلي الكحلي */}
      <Button
        to="/hours-bank"
        size="md"
        className="w-full h-[42px] rounded-xl !bg-primary-blue !text-white font-sans text-xs font-bold hover:opacity-90 gap-2"
      >
        <span>اكتشف كيف تستخدم رصيدك</span>
        <ArrowLeft className="w-4 h-4 shrink-0" />
      </Button>
    </div>
  );
}
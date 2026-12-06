import { Lock, CreditCard, Clock, Headset, BadgeCheck } from "lucide-react";

const TRUST_HIGHLIGHTS = [
  {
    id: "encrypted-data",
    icon: Lock,
    iconColor: "text-[#0B2D7A]",
    title: "بياناتك مشفرة ومحمية",
    subtitle: "وفق أعلى معايير الخصوصية",
  },
  {
    id: "no-credit-cards",
    icon: CreditCard,
    iconColor: "text-[#10B981]",
    title: "لا بطاقات ائتمانية",
    subtitle: "التبادل بنكي بالوقت والمعرفة فقط",
  },
  {
    id: "equal-hours",
    icon: Clock,
    iconColor: "text-golden-yellow",
    title: "ساعة بساعة متكافئة",
    subtitle: "دفتر أستاذ عادل ومحكم",
  },
  {
    id: "community-moderation",
    icon: Headset,
    iconColor: "text-[#0B2D7A]",
    title: "إشراف وتوفيق مجتمعي",
    subtitle: "دعم متواصل لإنجاح جلساتك",
  },
];

export default function TrustAndBadgeSection() {
  return (
    <section dir="rtl" className="py-10 sm:py-12 bg-surface-elevated">
      <div className="skillink-container max-w-[1200px] flex flex-col gap-22">
        {/* 1. الشريط العلوي: المزايا الأربع */}
        <div className="w-full bg-[#EFF5FC]! dark:bg-surface rounded-[16px] px-6 sm:px-10 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_HIGHLIGHTS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.id}
                className="flex flex-col items-center justify-center text-center gap-[4px]"
              >
                <IconComponent
                  className={`w-[22px] h-[23px] ${item.iconColor} mb-1 shrink-0`}
                  strokeWidth={2}
                />
                <h3 className="font-heading text-[13px] font-bold text-[#0B2D7A] dark:text-primary-blue m-0 leading-snug">
                  {item.title}
                </h3>
                <p className="font-sans font-medium text-[12px] leading-[18px] text-[#7A7B9B] dark:text-text-muted m-0">
                  {item.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* 2. الحاوية البيضاوية السفلية (Frame 143) */}
        <div className="w-full min-h-[179px] bg-[#F7F5EF]/[0.84] dark:bg-surface border-[4px] border-[#0B2D7A]/[0.53] rounded-[32px] lg:rounded-[200px] px-6 sm:px-12 lg:px-16 py-7 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-12">
          {/* الديف الأول (على اليمين): العنوان والوصف فوق وتحت وبينهما gap */}
          <div className="flex flex-col items-center lg:items-start gap-3 text-center lg:text-right">
            <div className="inline-flex items-center gap-2">
              <BadgeCheck className="w-5 h-5 text-[#0B2D7A] dark:text-primary-blue shrink-0" />
              <h4 className="font-heading text-base sm:text-lg font-bold text-[#0B2D7A] dark:text-text-primary m-0">
                شارة «خبير تبادل معتمد» لسيرتك المهنية
              </h4>
            </div>

            <p className="font-sans font-medium text-xs sm:text-[13px] leading-relaxed text-[#7A7B9B] dark:text-text-secondary max-w-[540px] m-0">
              عند إتمامك 10 ساعات تبادل مع تقييم ممتاز، تمنحك المنصة رابط إثبات
              رسمي وشارة رقمية معتمدة تضاف إلى لينكد إن وسيرتك الذاتية لتوثيق
              عطائك المجتمعي.
            </p>
          </div>

          {/* الديف الثاني (على اليسار): الشارة البيضاء */}
          <div className="shrink-0">
            <div className="h-[36px] px-[16px] py-[8px] rounded-[8px] bg-[#FFFFFF] dark:bg-surface-elevated border border-[#253047]/[0.44] inline-flex items-center justify-center gap-[4px] text-[#0B2D7A] dark:text-primary-blue font-sans text-xs font-bold">
              <BadgeCheck className="w-4 h-4 text-[#0B2D7A] dark:text-primary-blue shrink-0" />
              <span>معتمدة لدى +40 جهة شريكة</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
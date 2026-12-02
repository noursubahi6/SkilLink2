import {
  Calendar,
  LogIn,
  Armchair,
  BadgeCheck,
} from "lucide-react";
import Eyebrow from "../../../components/ui/Eyebrow";
import SectionHeader from "../../../components/ui/SectionHeader";
import Button from "../../../components/ui/Button";
import SeasonCohortCard from "./SeasonCohortCard";

export default function ActiveSeasonsSection() {
  const seasons = [
    {
      id: "languages-cohort",
      statusText: "نشط الآن • الأسبوع 2",
      statusColor: "text-primary-blue",
      participantsText: "84 مشارك",
      title: "موسم اللغات والترجمة التطبيقية",
      description:
        "غرف محادثة ثنائية وجماعية (الإنجليزية، الفرنسية، الألمانية) يتبادل فيها المتعلمون تصحيح النطق والمفردات مع متحدثين أصليين.",
      costText: "إيداع 3 ساعات تعليمية",
      ctaText: "انضم للمجموعة المعرفية",
      ctaIcon: LogIn,
    },
    {
      id: "design-cohort",
      statusText: "يبدأ خلال 4 أيام",
      statusColor: "text-primary-blue",
      participantsText: "120 مسجل",
      title: "شهر التصميم وبناء الهوية البصرية",
      description:
        "تبادل نقد الأعمال التصميمية، جلسات تدريب Figma والخط العربي، مع إنتاج هويات بصرية متكاملة لمشاريع زملائك في الفوج.",
      costText: "إيداع 4 ساعات تصميم",
      ctaText: "احجز مقعدك التبادلي",
      ctaIcon: Armchair,
    },
    {
      id: "crafts-cohort",
      statusText: "موسم مفتوح للتسجيل",
      statusColor: "text-primary-blue",
      participantsText: "65 صانع",
      title: "شهر الحرف والمهارات الإبداعية",
      description:
        "تعلّم صناعة الفخار، فن التطريز، وتجليد الكتب اليدوي في مقابل تقديم نصائح تقنية واستشارات تصوير المنتجات للمشاركين.",
      costText: "إيداع ساعتين حرفيتين",
      ctaText: "انضم للمجموعة المعرفية",
      ctaIcon: LogIn,
    },
  ];

  return (
    <section dir="rtl" className="py-section-y bg-surface-elevated">
      <div className="skillink-container flex flex-col gap-8">
        {/* 1. الحاوية الرئيسية للمواسم (الخلفية الكريمية الفاتحة) */}
        <div className="bg-surface/65 border border-border-subtle rounded-[16px] p-6 sm:p-10 lg:p-12 flex flex-col gap-10">
          {/* ترويسة السكشن */}
          <div className="flex flex-col gap-3">
            {/* استدعاء Eyebrow في الأعلى على اليمين */}
            <div className="self-start">
              <Eyebrow>التبادل الجماعي والمجموعات</Eyebrow>
            </div>

            {/* استدعاء SectionHeader على اليمين + زر استعراض كل المواسم على اليسار */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <SectionHeader
                align="right"
                size="md"
                title="مواسم التبادل النشطة لشهر مارس 2026"
                description="انضم إلى أفواج التدريب التشاركي حيث يتبادل عشرات المهتمين الخبرات في ورش عمل جماعية مكثفة."
              />

              <Button
                to="/seasons"
                size="sm"
                className="!bg-surface-elevated !text-primary-blue border border-border-subtle rounded-xl font-sans text-xs sm:text-sm font-bold px-4 py-2.5 hover:bg-surface shrink-0 self-start lg:self-end"
              >
                <span>استعراض كل المواسم</span>
                <Calendar className="w-4 h-4 shrink-0" />
              </Button>
            </div>
          </div>

          {/* شبكة الكروت الثلاثة */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {seasons.map((season) => (
              <SeasonCohortCard
                key={season.id}
                statusText={season.statusText}
                statusColor={season.statusColor}
                participantsText={season.participantsText}
                title={season.title}
                description={season.description}
                costText={season.costText}
                ctaText={season.ctaText}
                ctaIcon={season.ctaIcon}
              />
            ))}
          </div>
        </div>

        {/* 2. الشريط السفلي الدائري (شارة خبير تبادل معتمد) */}
        <div className="bg-surface/65 border border-primary-blue/25 rounded-full px-6 sm:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* النص على اليمين */}
          <div className="flex flex-col gap-1.5 text-center md:text-right">
            <div className="inline-flex items-center justify-center md:justify-start gap-2">
              <BadgeCheck className="w-5 h-5 text-primary-blue shrink-0" />
              <h4 className="font-heading text-base sm:text-lg font-bold text-text-primary m-0">
                شارة «خبير تبادل معتمد» لسيرتك المهنية
              </h4>
            </div>
            <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-text-secondary max-w-2xl m-0">
              عند إتمامك 10 ساعات تبادل مع تقييم ممتاز، تمنحك المنصة رابط إثبات
              رسمي وشارة رقمية معتمدة تضاف إلى لينكد إن وسيرتك الذاتية لتوثيق
              عطائك المجتمعي.
            </p>
          </div>

          {/* الشارة البيضاء على اليسار */}
          <div className="inline-flex items-center gap-2 bg-surface-elevated border border-primary-blue/20 text-primary-blue font-sans text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl shadow-2xs shrink-0">
            <BadgeCheck className="w-4 h-4 text-primary-blue shrink-0" />
            <span>معتمدة لدى +40 جهة شريكة</span>
          </div>
        </div>
      </div>
    </section>
  );
}
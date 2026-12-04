import { Link } from "react-router-dom";
import { Clock, ArrowLeft } from "lucide-react";
import { useMyHours, formatHoursDisplay } from "../../../hooks/hoursBank/useHours";
import { useMyProfile } from "../../../hooks/user/useProfile";
import Button from "../../../components/ui/Button";

export default function MembershipHeroSection() {
  const { data: hoursData, isLoading: isHoursLoading, isError: isHoursError } = useMyHours();
  const { data: profileData, isLoading: isProfileLoading } = useMyProfile();

  const rawAvailable =
    hoursData?.available ??
    hoursData?.hoursAvailable ??
    hoursData?.data?.available ??
    hoursData?.data?.hoursAvailable ??
    profileData?.hoursAvailable;

  const isLoading = isHoursLoading && isProfileLoading;
  const isValidBalance =
    !isLoading &&
    rawAvailable !== undefined &&
    rawAvailable !== null &&
    !Number.isNaN(Number(rawAvailable));

  const formattedHours = isValidBalance
    ? formatHoursDisplay(Number(rawAvailable))
    : "--:--";

  return (
    <section className="w-full bg-primary-blue text-white py-12 sm:py-16">
      <div className="skillink-container flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-12">
        <div className="flex flex-col gap-3.5 max-w-2xl text-right">
          <nav
            aria-label="مسار الصفحة"
            className="font-sans text-xs text-white/75 flex items-center gap-1.5"
          >
            <Link to="/" className="hover:text-white transition-colors">
              الرئيسية
            </Link>
            <span>‹</span>
            <span className="font-bold text-white">الخطط والعضوية</span>
          </nav>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-white leading-tight m-0">
            الخطط والعضوية
          </h1>

          <p className="font-sans text-xs sm:text-sm lg:text-[15px] text-white/85 leading-relaxed m-0">
            اكتشف خيارات العضوية والباقات التي تساعدك على تطوير تجربتك في تبادل المهارات، وزيادة رصيد ساعاتك، والوصول إلى مزايا حصرية مصممة لنموك المهني.
          </p>
        </div>

        <div className="w-full sm:w-[370px] lg:w-[400px] bg-surface-elevated text-text-primary rounded-[22px] p-6 shadow-xl flex flex-col gap-5 shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5 min-w-0">
              <span className="font-sans text-xs font-medium text-text-muted">
                رصيد الساعات الحالي
              </span>

              <div className="flex items-center gap-2.5 flex-nowrap">
                <span
                  dir="ltr"
                  className={`font-heading text-2xl sm:text-[26px] font-extrabold text-primary-blue whitespace-nowrap ${
                    isLoading ? "animate-pulse" : ""
                  }`}
                >
                  {formattedHours}
                </span>

                <span className="font-heading text-base sm:text-lg font-bold text-primary-blue whitespace-nowrap">
                  ساعة متاحة
                </span>

                <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-primary-blue font-sans text-[11px] font-bold whitespace-nowrap shrink-0">
                  {isHoursError && !isValidBalance ? "غير متاح" : "نشط"}
                </span>
              </div>
            </div>

            <div className="w-11 h-11 rounded-2xl bg-sky-100 text-primary-blue flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
          </div>

          <Button
            to="/time-bank"
            size="md"
            className="w-full !rounded-xl border border-border-subtle !bg-surface-elevated !text-primary-blue hover:!bg-surface font-bold gap-2"
          >
            <span>الانتقال إلى بنك الساعات</span>
            <ArrowLeft className="w-4 h-4 shrink-0" />
          </Button>
        </div>
      </div>
    </section>
  );
}
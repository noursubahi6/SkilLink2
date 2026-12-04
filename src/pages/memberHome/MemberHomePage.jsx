import { Link } from "react-router-dom";
import { Search, UserPlus, ArrowLeft, Sparkles } from "lucide-react";
import Button from "../../components/ui/Button";
import HoursBalanceCard from "../../components/ui/HoursBalanceCard";
import ActiveAgreementCard from "../../components/shared/ActiveAgreementCard";
import PendingRequestCard from "../../components/shared/PendingRequestCard";
import SuggestionMemberCard from "../../components/shared/SuggestionMemberCard";
import { useMemberProfile } from "../../hooks/dashboard/useMemberProfile";
import { useHoursBalance } from "../../hooks/dashboard/useHoursBalance";
import {
  useActiveAgreements,
  useConfirmAgreement,
} from "../../hooks/dashboard/useActiveAgreements";
import { usePendingRequests } from "../../hooks/dashboard/usePendingRequests";
import { useBestSuggestions } from "../../hooks/dashboard/useBestSuggestions";

export default function MemberHomePage() {
  const { data: user, isLoading: isUserLoading } = useMemberProfile();
  const {
    data: hours = { total: 0, reserved: 0, available: 0 },
    isLoading: isHoursLoading,
  } = useHoursBalance();
  const {
    data: agreements = [],
    isLoading: isAgreementsLoading,
  } = useActiveAgreements(1, 5);
  const {
    data: requests = [],
    isLoading: isRequestsLoading,
  } = usePendingRequests(1, 5);
  const {
    data: matches = [],
    isLoading: isMatchesLoading,
  } = useBestSuggestions(1, 3);

  const confirmAgreementMutation = useConfirmAgreement();

  const isHeaderLoading = isUserLoading || isHoursLoading;
  const firstName = user?.name?.trim()?.split(" ")?.[0] || "عضو مهارة";

  return (
    <main dir="rtl" className="min-h-screen bg-bg-neutral py-8 sm:py-10">
      <div className="skillink-container flex flex-col gap-10">
        {/* 1. القسم العلوي: الترحيب بالعضو + بطاقة الساعات المشتركة */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 flex flex-col items-start text-right gap-4">
            <span className="inline-flex items-center gap-1.5 bg-surface-elevated border border-border-subtle px-3 py-1 rounded-full font-sans text-xs font-bold text-primary-blue">
              <Sparkles className="w-3.5 h-3.5 text-golden-yellow" />
              <span>لوحة التبادل المعرفي</span>
            </span>

            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-primary-blue m-0 leading-tight">
              أهلاً بعودتك يا{" "}
              <span className="text-golden-yellow">
                {isHeaderLoading ? "..." : firstName}
              </span>
            </h1>

            <p className="font-sans text-xs sm:text-sm text-text-secondary max-w-xl m-0 leading-relaxed">
              وقتك له قيمة عند غيرك؛ ابدأ تبادلاً جديداً اليوم فربما تجد من يحتاج
              مهارتك ويقدم لك ما تتمناه.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                to="/skills"
                size="md"
                className="!rounded-xl !bg-primary-blue !text-white hover:opacity-90"
              >
                <Search className="w-4 h-4" />
                <span>استكشف المهارات</span>
              </Button>

              <Button
                to="/discover"
                size="md"
                className="!rounded-xl border border-primary-blue/30 !bg-surface-elevated !text-primary-blue hover:!bg-primary-blue/5"
              >
                <UserPlus className="w-4 h-4" />
                <span>ابحث عن شريك تبادل</span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HoursBalanceCard
              available={hours.available}
              reserved={hours.reserved}
              total={hours.total}
              historyTo="/hours-bank"
            />
          </div>
        </section>

        {/* 2. عمودا الاتفاقيات النشطة والطلبات المعلقة */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* الاتفاقيات النشطة */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-lg font-bold text-primary-blue m-0">
                الاتفاقيات النشطة
              </h2>
              <Link
                to="/requests"
                className="inline-flex items-center gap-1 font-sans text-xs font-bold text-primary-blue hover:opacity-80"
              >
                <span>عرض الكل</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>
            </div>

            {isAgreementsLoading ? (
              <p className="font-sans text-xs text-text-muted text-center py-6 bg-surface-elevated rounded-2xl border border-border-subtle m-0">
                جاري تحميل الاتفاقيات...
              </p>
            ) : agreements.length === 0 ? (
              <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-6 text-center flex flex-col items-center gap-3">
                <p className="font-sans text-xs sm:text-sm text-text-muted m-0">
                  لا توجد اتفاقيات نشطة حالياً. ابدأ بطلب تبادل مهارة من الأعضاء!
                </p>
                <Button
                  to="/skills"
                  size="sm"
                  className="!rounded-xl !bg-primary-blue !text-white"
                >
                  استكشف المهارات الآن
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {agreements.map((ag) => (
                  <ActiveAgreementCard
                    key={ag.id}
                    agreement={ag}
                    onConfirm={confirmAgreementMutation.mutate}
                    isConfirming={confirmAgreementMutation.isPending}
                  />
                ))}
              </div>
            )}
          </div>

          {/* الطلبات المعلقة */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-lg font-bold text-primary-blue m-0">
                الطلبات المعلقة
              </h2>
              <Link
                to="/requests"
                className="inline-flex items-center gap-1 font-sans text-xs font-bold text-primary-blue hover:opacity-80"
              >
                <span>عرض الكل</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>
            </div>

            {isRequestsLoading ? (
              <p className="font-sans text-xs text-text-muted text-center py-6 bg-surface-elevated rounded-2xl border border-border-subtle m-0">
                جاري تحميل الطلبات...
              </p>
            ) : requests.length === 0 ? (
              <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-6 text-center">
                <p className="font-sans text-xs sm:text-sm text-text-muted m-0">
                  لا توجد طلبات معلقة بانتظار ردك حالياً.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {requests.map((req) => (
                  <PendingRequestCard key={req.id} request={req} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 3. قسم أفضل اقتراحاتك في الأسفل */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading text-xl font-bold text-primary-blue m-0">
                أفضل اقتراحاتك
              </h2>
              <p className="font-sans text-xs text-text-secondary m-0 mt-0.5">
                أشخاص يقدمون ما تريد تعلمه ويتطلعون لمهارتك الآن
              </p>
            </div>

            <Link
              to="/skills"
              className="inline-flex items-center gap-1 font-sans text-xs font-bold text-primary-blue hover:opacity-80"
            >
              <span>كل الاقتراحات</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>

          {isMatchesLoading ? (
            <p className="font-sans text-xs text-text-muted text-center py-6 bg-surface-elevated rounded-2xl border border-border-subtle m-0">
              جاري البحث عن أفضل الاقتراحات...
            </p>
          ) : matches.length === 0 ? (
            <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-6 text-center flex flex-col items-center gap-3">
              <p className="font-sans text-xs sm:text-sm text-text-muted m-0">
                لا توجد اقتراحات مطابقة حالياً. أضف المزيد من مهاراتك أو استكشف أعضاء المجتمع!
              </p>
              <Button
                to="/skills"
                size="sm"
                className="!rounded-xl !bg-primary-blue !text-white"
              >
                استكشف الأعضاء والمهارات
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {matches.map((member) => (
                <SuggestionMemberCard key={member.id} member={member} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
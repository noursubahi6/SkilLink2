import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ArrowLeft, Sparkles } from "lucide-react";
import Button from "../../components/ui/Button";
import BrandLoader from "../../components/ui/BrandLoader";
import HoursBalanceCard from "../../components/ui/HoursBalanceCard";
import ActiveAgreementCard from "../../components/shared/ActiveAgreementCard";
import PendingRequestCard from "../../components/shared/PendingRequestCard";
import SuggestionMemberCard from "../../components/shared/SuggestionMemberCard";
import RequestSwapModal from "../../components/shared/RequestSwapModal";
import { useMemberProfile } from "../../hooks/dashboard/useMemberProfile";
import { useActiveAgreements, useConfirmAgreement } from "../../hooks/dashboard/useActiveAgreements";
import { usePendingRequests } from "../../hooks/dashboard/usePendingRequests";
import { useBestSuggestions } from "../../hooks/dashboard/useBestSuggestions";

export default function MemberHomePage() {
  const [selectedPartnerMember, setSelectedPartnerMember] = useState(null);

  const { data: user, isLoading: isUserLoading } = useMemberProfile();
  const { data: agreements = [], isLoading: isAgreementsLoading } = useActiveAgreements(1, 5);
  const { data: requests = [], isLoading: isRequestsLoading } = usePendingRequests(1, 5);
  const { data: matches = [], isLoading: isMatchesLoading } = useBestSuggestions(1, 3);

  const confirmAgreementMutation = useConfirmAgreement();

  const firstName = user?.name?.trim()?.split(" ")?.[0] || "عضو مهارة";

  return (
    <main dir="rtl" className="min-h-screen bg-surface-elevated py-8 sm:py-10 transition-colors duration-200">
      <div className="skillink-container flex flex-col gap-10">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.14, delayChildren: 0.1 },
              },
            }}
            className="lg:col-span-7 flex flex-col items-start text-right gap-4"
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="inline-flex items-center gap-1.5 bg-surface border border-border-subtle px-3 py-1 rounded-full font-sans text-xs font-bold text-primary-blue"
            >
              <Sparkles className="w-3.5 h-3.5 text-golden-yellow" />
              <span>لوحة التبادل المعرفي</span>
            </motion.span>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="font-heading text-2xl sm:text-4xl font-extrabold text-primary-blue m-0 leading-tight"
            >
              أهلاً بعودتك يا <span className="text-golden-yellow">{isUserLoading ? "..." : firstName}</span>
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="font-sans text-xs sm:text-sm text-text-secondary max-w-xl m-0 leading-relaxed"
            >
              وقتك له قيمة عند غيرك؛ ابدأ تبادلاً جديداً اليوم فربما تجد من يحتاج مهارتك ويقدم لك ما تتمناه.
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="pt-1"
            >
              <motion.div
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25 }}
              >
                <Button
                  to="/discover"
                  size="md"
                  className="!rounded-xl !bg-[#0B2D7A] !text-white hover:opacity-90 px-6 gap-2 shadow-xs"
                >
                  <Search className="w-4 h-4 shrink-0" />
                  <span>ابحث عن شريك تبادل</span>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          <div className="lg:col-span-5">
            <HoursBalanceCard />
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-lg font-bold text-primary-blue m-0">الاتفاقيات النشطة</h2>
              <Link
                to="/requests"
                className="group inline-flex items-center gap-1 font-sans text-xs font-bold text-primary-blue hover:opacity-80"
              >
                <span>عرض الكل</span>
                <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
              </Link>
            </div>

            {isAgreementsLoading ? (
              <div className="bg-surface-elevated rounded-2xl border border-border-subtle">
                <BrandLoader text="جاري تحميل الاتفاقيات..." />
              </div>
            ) : agreements.length === 0 ? (
              <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-6 text-center flex flex-col items-center gap-3">
                <p className="font-sans text-xs sm:text-sm text-text-muted m-0">
                  لا توجد اتفاقيات نشطة حالياً. ابدأ بطلب تبادل مهارة من الأعضاء!
                </p>
                <Button to="/discover" size="sm" className="!rounded-xl !bg-[#0B2D7A] !text-white">
                  ابحث عن شريك تبادل
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {agreements.map((ag, idx) => (
                  <ActiveAgreementCard
                    key={ag.id}
                    agreement={ag}
                    index={idx}
                    onConfirm={confirmAgreementMutation.mutate}
                    isConfirming={confirmAgreementMutation.isPending}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-lg font-bold text-primary-blue m-0">الطلبات المعلقة</h2>
              <Link
                to="/requests"
                className="group inline-flex items-center gap-1 font-sans text-xs font-bold text-primary-blue hover:opacity-80"
              >
                <span>عرض الكل</span>
                <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
              </Link>
            </div>

            {isRequestsLoading ? (
              <div className="bg-surface-elevated rounded-2xl border border-border-subtle">
                <BrandLoader text="جاري تحميل الطلبات..." />
              </div>
            ) : requests.length === 0 ? (
              <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-6 text-center">
                <p className="font-sans text-xs sm:text-sm text-text-muted m-0">
                  لا توجد طلبات معلقة بانتظار ردك حالياً.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {requests.map((req, idx) => (
                  <PendingRequestCard key={req.id} request={req} index={idx} />
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading text-xl font-bold text-primary-blue m-0">أفضل اقتراحاتك</h2>
              <p className="font-sans text-xs text-text-secondary m-0 mt-0.5">
                أشخاص يقدمون ما تريد تعلمه ويتطلعون لمهارتك الآن
              </p>
            </div>

            <Link
              to="/discover"
              className="group inline-flex items-center gap-1 font-sans text-xs font-bold text-primary-blue hover:opacity-80"
            >
              <span>كل الاقتراحات</span>
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
            </Link>
          </div>

          {isMatchesLoading ? (
            <div className="bg-surface-elevated rounded-2xl border border-border-subtle">
              <BrandLoader text="جاري البحث عن أفضل الاقتراحات..." />
            </div>
          ) : matches.length === 0 ? (
            <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-6 text-center flex flex-col items-center gap-3">
              <p className="font-sans text-xs sm:text-sm text-text-muted m-0">
                لا توجد اقتراحات مطابقة حالياً. أضف المزيد من مهاراتك أو استكشف أعضاء المجتمع!
              </p>
              <Button to="/discover" size="sm" className="!rounded-xl !bg-[#0B2D7A] !text-white">
                استكشف الأعضاء والمهارات
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {matches.map((member, idx) => (
                <SuggestionMemberCard
                  key={(member?.user || member)?.id || member?.id || idx}
                  member={member}
                  index={idx}
                  onRequestSwap={setSelectedPartnerMember}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      <RequestSwapModal
        isOpen={Boolean(selectedPartnerMember)}
        onClose={() => setSelectedPartnerMember(null)}
        partnerMember={selectedPartnerMember}
      />
    </main>
  );
}

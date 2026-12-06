import { useState } from "react";
import { Clock } from "lucide-react";
import { useReceivedRequests, useSentRequests } from "../../hooks/requests/useRequests";
import { useAgreementsList } from "../../hooks/agreements/useAgreements";
import { useAuthStore } from "../../store/useAuthStore";
import IncomingRequestsTab from "./components/IncomingRequestsTab";
import SentRequestsTab from "./components/SentRequestsTab";
import AgreementsTab from "./components/AgreementsTab";

export default function SwapsRequestsPage() {
  const [activeTab, setActiveTab] = useState("received"); // 'received' | 'sent' | 'agreements'
  const user = useAuthStore((s) => s.user);

  const { data: receivedRequests = [], isLoading: isReceivedLoading } = useReceivedRequests({
    page: 1,
    limit: 10,
  });

  const { data: sentRequests = [], isLoading: isSentLoading } = useSentRequests({
    page: 1,
    limit: 10,
  });

  const { data: agreements = [], isLoading: isAgreementsLoading } = useAgreementsList();

  const availableHours = user?.hoursAvailable ?? user?.availableHours ?? user?.balance ?? 0;

  const tabs = [
    {
      id: "received",
      label: "الطلبات الواردة",
      count: receivedRequests.length,
    },
    {
      id: "sent",
      label: "الطلبات الصادرة",
      count: sentRequests.length,
    },
    {
      id: "agreements",
      label: "الاتفاقيات",
      count: agreements.length,
    },
  ];

  return (
    <main dir="rtl" className="min-h-screen bg-surface py-8 sm:py-10 pb-16 transition-colors duration-200">
      <div className="skillink-container flex flex-col gap-6 sm:gap-8">
        <section className="flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5 font-sans text-xs">
            <span className="font-bold text-secondary-blue">مركز التبادل</span>
            <span className="text-text-muted">•</span>
            <span className="text-text-muted">إدارة الطلبات</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-primary-blue m-0">
            الطلبات والعروض
          </h1>

          <p className="font-sans text-xs sm:text-sm text-text-secondary m-0 leading-relaxed">
            تابع طلبات تبادل المهارات الواردة إليك، وأرسل عروضك المناسبة بنظام ساعة بساعة.
          </p>
        </section>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border-subtle pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-primary-blue text-white shadow-xs"
                      : "bg-surface-elevated border border-border-subtle text-text-secondary hover:border-primary-blue/40 hover:text-primary-blue"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`min-w-5 h-5 px-1.5 rounded-full text-[11px] font-extrabold inline-flex items-center justify-center ${
                      isActive
                        ? "bg-golden-yellow text-[#0B2D7A]"
                        : "bg-surface text-text-muted border border-border-subtle"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-elevated border border-border-subtle font-sans text-xs text-text-secondary w-fit">
            <Clock className="w-4 h-4 text-primary-blue shrink-0" />
            <span>
              رصيدك المتاح:{" "}
              <strong className="font-extrabold text-primary-blue">{availableHours} ساعة</strong>
            </span>
          </div>
        </div>

        <section className="flex flex-col gap-4">
          {activeTab === "received" && (
            <IncomingRequestsTab requests={receivedRequests} isLoading={isReceivedLoading} />
          )}

          {activeTab === "sent" && (
            <SentRequestsTab requests={sentRequests} isLoading={isSentLoading} />
          )}

          {activeTab === "agreements" && (
            <AgreementsTab agreements={agreements} isLoading={isAgreementsLoading} />
          )}
        </section>
      </div>
    </main>
  );
}
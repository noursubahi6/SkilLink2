
import { useState } from "react";
import {
  useReceivedRequests,
  useSentRequests,
} from "../../hooks/requests/useRequests";
import { useAgreementsList } from "../../hooks/agreements/useAgreements";

import IncomingRequestsTab from "./components/IncomingRequestsTab";
import SentRequestsTab from "./components/SentRequestsTab";
import AgreementsTab from "./components/AgreementsTab";

export default function SwapsRequestsPage() {
  const [activeTab, setActiveTab] = useState("received");

  const {
    data: receivedRequests = [],
    isLoading: isReceivedLoading,
  } = useReceivedRequests({
    page: 1,
    limit: 10,
  });

  const {
    data: sentRequests = [],
    isLoading: isSentLoading,
  } = useSentRequests({
    page: 1,
    limit: 10,
  });

  const {
    data: agreements = [],
    isLoading: isAgreementsLoading,
  } = useAgreementsList();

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
      label: "الاتفاقيات الجارية والمكتملة",
      count: agreements.length,
    },
  ];

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-surface py-8 sm:py-10 pb-16 transition-colors duration-300"
    >
      <div className="skillink-container flex flex-col gap-8">

        {/* عنوان الصفحة */}
        <section className="flex flex-col gap-2">
          <span className="font-sans text-xs text-text-muted">
            مركز التبادل • إدارة الطلبات
          </span>

          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-primary-blue m-0">
            الطلبات والعروض
          </h1>

          <p className="font-sans text-xs sm:text-sm text-text-secondary m-0">
            تابع طلبات تبادل المهارات الواردة والصادرة، وأطلع على حالات القبول والرفض وتفاصيل الاتفاقيات.
          </p>
        </section>

        {/* أزرار التبويبات */}
        <div className="flex items-center gap-2 border-b border-border-subtle pb-4 overflow-x-auto">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={isActive}
                className={`px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer shrink-0 ${
                  isActive
                    ? "bg-primary-blue text-white shadow-sm"
                    : "bg-surface-elevated border border-border-subtle text-text-secondary hover:bg-primary-blue/10 hover:text-primary-blue"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>

        {/* محتوى التبويبات */}
        <section className="flex flex-col gap-4">

          {activeTab === "received" && (
            <IncomingRequestsTab
              requests={receivedRequests}
              isLoading={isReceivedLoading}
            />
          )}

          {activeTab === "sent" && (
            <SentRequestsTab
              requests={sentRequests}
              isLoading={isSentLoading}
            />
          )}

          {activeTab === "agreements" && (
            <AgreementsTab
              agreements={agreements}
              isLoading={isAgreementsLoading}
            />
          )}

        </section>
      </div>
    </main>
  );
}

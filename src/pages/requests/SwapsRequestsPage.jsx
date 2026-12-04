import { useState } from "react";
import { useReceivedRequests, useSentRequests } from "../../hooks/requests/useRequests";
import { useAgreementsList } from "../../hooks/agreements/useAgreements";
import IncomingRequestsTab from "./components/IncomingRequestsTab";
import SentRequestsTab from "./components/SentRequestsTab";
import AgreementsTab from "./components/AgreementsTab";

export default function SwapsRequestsPage() {
  const [activeTab, setActiveTab] = useState("received"); // 'received' | 'sent' | 'agreements'

  const { data: receivedRequests = [], isLoading: isReceivedLoading } = useReceivedRequests({
    page: 1,
    limit: 10,
  });
  const { data: sentRequests = [], isLoading: isSentLoading } = useSentRequests({
    page: 1,
    limit: 10,
  });
  const { data: agreements = [], isLoading: isAgreementsLoading } = useAgreementsList();

  return (
    <main dir="rtl" className="min-h-screen bg-[#faf8f2] py-8 sm:py-10 pb-16">
      <div className="skillink-container flex flex-col gap-8">
        {/* ترويسة الصفحة */}
        <section className="flex flex-col gap-2">
          <span className="font-sans text-xs text-text-muted">مركز التبادل • إدارة الطلبات</span>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-primary-blue m-0">
            الطلبات والعروض
          </h1>
          <p className="font-sans text-xs sm:text-sm text-text-secondary m-0">
            تابع طلبات تبادل المهارات الواردة والصادرة، وأطلع على حالات القبول والرفض وتفاصيل الاتفاقيات.
          </p>
        </section>

        {/* أزرار التبويبات */}
        <div className="flex items-center gap-2 border-b border-border-subtle pb-4 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab("received")}
            className={`px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0 ${
              activeTab === "received"
                ? "bg-primary-blue text-white"
                : "bg-surface-elevated border border-border-subtle text-text-secondary hover:bg-surface"
            }`}
          >
            الطلبات الواردة ({receivedRequests.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("sent")}
            className={`px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0 ${
              activeTab === "sent"
                ? "bg-primary-blue text-white"
                : "bg-surface-elevated border border-border-subtle text-text-secondary hover:bg-surface"
            }`}
          >
            الطلبات الصادرة ({sentRequests.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("agreements")}
            className={`px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0 ${
              activeTab === "agreements"
                ? "bg-primary-blue text-white"
                : "bg-surface-elevated border border-border-subtle text-text-secondary hover:bg-surface"
            }`}
          >
            الاتفاقيات الجارية والمكتملة ({agreements.length})
          </button>
        </div>

        {/* عرض التبويب النشط */}
        <div className="flex flex-col gap-4">
          {activeTab === "received" && (
            <IncomingRequestsTab requests={receivedRequests} isLoading={isReceivedLoading} />
          )}

          {activeTab === "sent" && (
            <SentRequestsTab requests={sentRequests} isLoading={isSentLoading} />
          )}

          {activeTab === "agreements" && (
            <AgreementsTab agreements={agreements} isLoading={isAgreementsLoading} />
          )}
        </div>
      </div>
    </main>
  );
}
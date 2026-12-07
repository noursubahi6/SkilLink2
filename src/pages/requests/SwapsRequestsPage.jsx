import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock3 } from "lucide-react";
import { useReceivedRequests, useSentRequests } from "../../hooks/requests/useRequests";
import { useAuthStore } from "../../store/useAuthStore";
import IncomingRequestsTab from "./components/IncomingRequestsTab";
import SentRequestsTab from "./components/SentRequestsTab";

export default function SwapsRequestsPage() {
  const [activeTab, setActiveTab] = useState("received");
  const user = useAuthStore((s) => s.user);

  const { data: receivedRequests = [], isLoading: isReceivedLoading } = useReceivedRequests({
    page: 1,
    limit: 10,
  });

  const { data: sentRequests = [], isLoading: isSentLoading } = useSentRequests({
    page: 1,
    limit: 10,
  });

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
  ];

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#FBF9EF] dark:bg-bg-neutral py-7 pb-16 transition-colors duration-200 sm:py-9"
    >
      <div className="skillink-container flex flex-col gap-6 sm:gap-7">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-1.5"
        >
          <div className="flex items-center gap-1.5 text-xs">
            <span className="font-bold text-[#234477] dark:text-primary-blue">مركز التبادل</span>
            <span className="text-[#A0A5B0] dark:text-text-muted">/</span>
            <span className="text-[#9299A8] dark:text-text-secondary">إدارة الطلبات</span>
          </div>

          <h1 className="m-0 text-2xl font-extrabold text-[#12377F] dark:text-text-primary sm:text-4xl">
            الطلبات والعروض
          </h1>

          <p className="m-0 text-xs leading-6 text-[#8991A3] dark:text-text-secondary sm:text-sm">
            تابع طلبات تبادل المهارات الواردة إليك، وأرسل عروضك المناسبة بنظام ساعة بساعة.
          </p>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col-reverse items-start justify-between gap-3 border-b border-border-subtle pb-4 sm:flex-row sm:items-center"
        >
          <div className="flex w-full items-center justify-end gap-2 sm:w-auto flex-wrap">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;

              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={active}
                  className={`inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl px-3 text-[11px] font-bold transition cursor-pointer sm:flex-none sm:px-5 sm:text-xs ${
                    active
                      ? "bg-[#12377F] dark:bg-primary-blue text-white shadow-sm"
                      : "border border-[#E7E5DC] dark:border-border-subtle bg-white dark:bg-surface-elevated text-[#6F7890] dark:text-text-secondary hover:border-[#12377F]/40 dark:hover:border-border-strong"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-extrabold ${
                      active
                        ? "bg-[#FFC928] text-[#173779]"
                        : "bg-[#F4F1E8] dark:bg-surface text-[#858B98] dark:text-text-muted"
                    }`}
                  >
                    {tab.count}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#EEEBDD] dark:border-border-subtle bg-[#F5F2E7] dark:bg-surface-elevated px-4 py-2 text-[11px] text-[#65718A] dark:text-text-secondary">
            <Clock3 size={14} className="text-[#234477] dark:text-primary-blue shrink-0" />
            <span>
              رصيدك المتاح:{" "}
              <strong className="font-extrabold text-[#12377F] dark:text-text-primary">{availableHours} ساعة</strong>
            </span>
          </div>
        </motion.div>

        <section className="flex flex-col gap-4">
          <AnimatePresence mode="wait">
            {activeTab === "received" ? (
              <motion.div
                key="received"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <IncomingRequestsTab requests={receivedRequests} isLoading={isReceivedLoading} />
              </motion.div>
            ) : (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <SentRequestsTab requests={sentRequests} isLoading={isSentLoading} />
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </main>
  );
}

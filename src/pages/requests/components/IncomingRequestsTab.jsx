import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Music2, Plus, Sparkles } from "lucide-react";
import BrandLoader from "../../../components/ui/BrandLoader";
import OfferModal from "./OfferModal";
import { resolveAvatarUrl } from "../../../api/user/userHelpers";

const getStudentName = (req) =>
  req?.student?.name ||
  req?.requester?.name ||
  req?.sender?.name ||
  req?.user?.name ||
  req?.studentName ||
  req?.name ||
  "مستخدم Skillink";

const getStudentAvatar = (req) => {
  const rawAvatar =
    req?.student?.avatarUrl ||
    req?.student?.avatar ||
    req?.requester?.avatarUrl ||
    req?.requester?.avatar ||
    req?.sender?.avatarUrl ||
    req?.sender?.avatar ||
    req?.user?.avatarUrl ||
    req?.user?.avatar ||
    req?.studentAvatar ||
    req?.avatarUrl ||
    req?.avatar;

  return resolveAvatarUrl(rawAvatar);
};

const getSkillTitle = (req) =>
  req?.skill?.description || req?.skill?.title || req?.skill?.name || req?.skill?.category?.name || "مهارة مطلوبة";

const relativeDate = (rawDate) => {
  if (!rawDate) return "اليوم";
  const date = new Date(rawDate);
  if (Number.isNaN(date.getTime())) return "اليوم";
  const today = new Date();
  const a = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const b = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const days = Math.round((a - b) / 86400000);
  if (days <= 0) return "اليوم";
  if (days === 1) return "أمس";
  if (days === 2) return "منذ يومين";
  if (days < 11) return `منذ ${days} أيام`;
  return date.toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const OFFER_STATUSES = new Set([
  "OFFERED",
  "OFFER_SENT",
  "OFFER_MADE",
  "OFFER_PENDING",
  "WAITING_FOR_RESPONSE",
  "AWAITING_RESPONSE",
]);

const CLOSED_STATUSES = new Set([
  "ACCEPTED",
  "APPROVED",
  "REJECTED",
  "DECLINED",
  "CANCELLED",
  "CANCELED",
  "COMPLETED",
  "EXPIRED",
]);

const checkHasOffer = (req, status) => {
  if (OFFER_STATUSES.has(status)) return true;
  if (Boolean(req?.hasOffer || req?.offerId || req?.offer || req?.sentOffer || req?.receivedOffer)) {
    return true;
  }
  if (Array.isArray(req?.offers) && req.offers.length > 0) return true;
  return req?.offerHours != null || req?.offer?.hours != null || req?.sentOffer?.hours != null;
};

export default function IncomingRequestsTab({ requests = [], isLoading }) {
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [conflictIds, setConflictIds] = useState(() => new Set());

  const markRequestAsConflict = (requestId) => {
    if (!requestId) return;
    setConflictIds((prev) => {
      const next = new Set(prev);
      next.add(String(requestId));
      return next;
    });
  };

  if (isLoading) return <BrandLoader text="جاري تحميل الطلبات الواردة..." />;

  if (!requests.length) {
    return (
      <div className="rounded-2xl border border-[#E8E6DE] dark:border-border-subtle bg-white dark:bg-surface-elevated p-10 text-center text-sm text-[#7A8499] dark:text-text-muted shadow-sm">
        لا توجد طلبات واردة حالياً.
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-4">
        {requests.map((req, idx) => {
          const name = getStudentName(req);
          const avatarUrl = getStudentAvatar(req);
          const status = String(req?.status || "PENDING").toUpperCase();
          const hasOffer = checkHasOffer(req, status);
          const isConflictClosed = conflictIds.has(String(req.id));
          const isClosed = CLOSED_STATUSES.has(status) || isConflictClosed;
          const canMakeOffer = !hasOffer && !isClosed;

          return (
            <motion.article
              key={req.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.07, 0.35),
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -3,
                transition: { type: "spring", stiffness: 280, damping: 24 },
              }}
              className="rounded-[20px] border border-[#E7E8ED] dark:border-border-subtle bg-white dark:bg-surface-elevated p-5 shadow-[0_5px_18px_rgba(19,43,92,0.07)] dark:shadow-none transition-colors sm:px-6 sm:py-5"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#12377F] dark:bg-primary-blue text-base font-extrabold text-white border border-border-subtle">
                      <span>{String(name).trim().charAt(0) || "م"}</span>
                      {avatarUrl && (
                        <img
                          src={avatarUrl}
                          alt={name}
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="m-0 text-sm font-extrabold text-[#173779] dark:text-text-primary sm:text-base">
                          {name}
                        </h3>
                        {canMakeOffer && (
                          <span className="rounded-full bg-[#FFC928] px-3 py-1 text-[11px] font-bold text-[#263A68]">
                            طلب جديد
                          </span>
                        )}
                        {hasOffer && (
                          <span className="rounded-full bg-[#FFF0B8] dark:bg-golden-yellow/20 px-3 py-1 text-[11px] font-bold text-[#806000] dark:text-golden-yellow">
                            تم إرسال العرض
                          </span>
                        )}
                        {!hasOffer && isConflictClosed && (
                          <span className="rounded-full bg-amber-100 dark:bg-amber-900/40 px-3 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                            حالة الطلب محدثة
                          </span>
                        )}
                      </div>
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#9299A8] dark:text-text-muted">
                        <CalendarDays size={12} />
                        {relativeDate(req.createdAt)}
                      </span>
                    </div>
                  </div>
                  <span className="hidden max-w-[45%] items-center gap-1.5 rounded-full bg-[#EAF3FF] dark:bg-surface px-3 py-1.5 text-[11px] font-bold text-[#23477F] dark:text-primary-blue sm:inline-flex">
                    <Sparkles size={13} />
                    {getSkillTitle(req)}
                  </span>
                </div>

                <span className="inline-flex w-fit max-w-full items-center gap-1.5 rounded-full bg-[#EAF3FF] dark:bg-surface px-3 py-1.5 text-[11px] font-bold text-[#23477F] dark:text-primary-blue sm:hidden">
                  <Sparkles size={13} />
                  {getSkillTitle(req)}
                </span>

                <p className="m-0 text-xs leading-7 text-[#7D879D] dark:text-text-secondary sm:text-sm">
                  {req.description || "طلب تبادل مهارة"}
                </p>

                {canMakeOffer && (
                  <div className="flex justify-start sm:justify-end">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedRequest({ ...req, __studentName: name })}
                      className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#12377F] dark:bg-primary-blue px-5 text-xs font-bold text-white transition hover:bg-[#0D2B68] dark:hover:opacity-90 sm:w-auto cursor-pointer"
                    >
                      <Plus size={15} /> تقديم عرض
                    </motion.button>
                  </div>
                )}

                {hasOffer && (
                  <div className="rounded-2xl border border-transparent dark:border-border-subtle bg-[#F5F2E7] dark:bg-surface px-4 py-3 text-xs font-bold text-[#234477] dark:text-text-primary">
                    <span className="inline-flex items-center gap-2">
                      <Music2 size={14} className="text-[#234477] dark:text-golden-yellow shrink-0" />
                      تم إرسال العرض، بانتظار رد المستفيد
                    </span>
                  </div>
                )}

                {!hasOffer && isConflictClosed && (
                  <div className="rounded-2xl border border-transparent dark:border-border-subtle bg-[#F5F2E7] dark:bg-surface px-4 py-3 text-xs font-bold text-[#234477] dark:text-text-primary">
                    <span>هذا الطلب لم يعد في حالة قيد الانتظار، يرجى تحديث الصفحة أو متابعة حالة الطلب.</span>
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {selectedRequest && (
        <OfferModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
          onConflict={(requestId) => markRequestAsConflict(requestId)}
        />
      )}
    </>
  );
}

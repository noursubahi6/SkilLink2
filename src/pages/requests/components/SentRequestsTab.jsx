import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import BrandLoader from "../../../components/ui/BrandLoader";
import { useRequestActions } from "../../../hooks/requests/useRequests";
import { resolveAvatarUrl } from "../../../api/user/profileApi";
import { CalendarDays, Clock3, MapPin, GraduationCap, Wrench, Check, X, Hourglass } from "lucide-react";

const getPartner = (req) => req?.provider || req?.receiver || req?.targetUser || req?.user || {};

const getName = (req) => {
  const partner = getPartner(req);
  return partner?.name || partner?.fullName || req?.providerName || req?.receiverName || "مستخدم Skillink";
};

const getPartnerAvatar = (req) => {
  const partner = getPartner(req);
  const rawAvatar =
    partner?.avatarUrl ||
    partner?.avatar ||
    req?.providerAvatar ||
    req?.receiverAvatar ||
    req?.avatarUrl ||
    req?.avatar;

  return resolveAvatarUrl(rawAvatar);
};

const getOffer = (req) => req?.offer || req?.sentOffer || req || {};

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function SentRequestsTab({ requests = [], isLoading }) {
  const navigate = useNavigate();
  const { acceptMutation, declineOfferMutation } = useRequestActions();

  if (isLoading) return <BrandLoader text="جاري تحميل الطلبات الصادرة..." />;

  if (!requests.length) {
    return (
      <div className="rounded-2xl border border-[#E8E6DE] dark:border-border-subtle bg-white dark:bg-surface-elevated p-10 text-center text-sm text-[#7A8499] dark:text-text-muted shadow-sm">
        لم تقم بإرسال أي طلبات بعد.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {requests.map((req, idx) => {
        const partnerName = getName(req);
        const partnerAvatarUrl = getPartnerAvatar(req);
        const offer = getOffer(req);
        const status = String(req.status || "PENDING").toUpperCase();
        const accepted = ["ACCEPTED", "APPROVED"].includes(status);
        const rejected = ["REJECTED", "DECLINED"].includes(status);
        const hasIncomingOffer =
          !accepted &&
          !rejected &&
          (["OFFERED", "OFFER_SENT", "WAITING_FOR_RESPONSE"].includes(status) ||
            Boolean(req.offer || req.receivedOffer || req.offerHours != null));
        const type = String(offer.type || req.offerType || req.type || "SERVICE").toUpperCase();
        const isLesson = type === "LESSON";
        const hours = offer.hours ?? req.offeredHours ?? req.offerHours ?? req.hours ?? "—";
        const deliveryDays = offer.deliveryDays ?? req.deliveryDays ?? req.offerDeliveryDays;
        const lessonAt = offer.lessonAt || req.lessonAt || req.offerLessonAt;
        const sessionType = offer.sessionType || req.sessionType || req.offerSessionType || "ONLINE";
        const agreementId = req?.agreement?.id || req?.agreementId;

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
                    <span>{partnerName.trim().charAt(0) || "م"}</span>
                    {partnerAvatarUrl && (
                      <img
                        src={partnerAvatarUrl}
                        alt={partnerName}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                  </div>

                  <div className="min-w-0">
                    <h3 className="m-0 text-sm font-extrabold text-[#173779] dark:text-text-primary sm:text-base">
                      {partnerName}
                    </h3>
                    <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#9299A8] dark:text-text-muted">
                      <CalendarDays size={12} />
                      {req.createdAt ? formatDate(req.createdAt) : ""}
                    </span>
                  </div>
                </div>
                {accepted ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    <Check size={13} /> تم قبول العرض
                  </span>
                ) : rejected ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-red-50 dark:bg-red-950/50 px-3 py-1.5 text-[11px] font-bold text-red-700 dark:text-red-300">
                    <X size={13} /> تم رفض العرض
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FFF3C9] dark:bg-golden-yellow/20 px-3 py-1.5 text-[11px] font-bold text-[#866500] dark:text-golden-yellow">
                    <Hourglass size={13} /> بانتظار الرد
                  </span>
                )}
              </div>

              <p className="m-0 text-xs leading-7 text-[#7D879D] dark:text-text-secondary sm:text-sm">
                {req.description || "طلب تبادل مهارة"}
              </p>

              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#EEEBDD] dark:border-border-subtle bg-[#F5F2E7] dark:bg-surface p-4 sm:grid-cols-4">
                <div>
                  <span className="mb-1 block text-[10px] text-[#8990A0] dark:text-text-muted">نوع العرض</span>
                  <strong className="inline-flex items-center gap-1 text-xs text-[#234477] dark:text-text-primary">
                    {isLesson ? (
                      <GraduationCap size={14} className="text-primary-blue" />
                    ) : (
                      <Wrench size={14} className="text-primary-blue" />
                    )}
                    {isLesson ? "درس (Lesson)" : "خدمة (Service)"}
                  </strong>
                </div>
                <div>
                  <span className="mb-1 block text-[10px] text-[#8990A0] dark:text-text-muted">عدد الساعات</span>
                  <strong className="inline-flex items-center gap-1 text-xs text-[#234477] dark:text-text-primary">
                    <Clock3 size={14} className="text-primary-blue" />
                    {hours} {hours === "—" ? "" : "ساعة"}
                  </strong>
                </div>
                <div>
                  <span className="mb-1 block text-[10px] text-[#8990A0] dark:text-text-muted">
                    {isLesson ? "موعد الدرس" : "مدة التسليم"}
                  </span>
                  <strong className="inline-flex items-center gap-1 text-xs text-[#234477] dark:text-text-primary">
                    <CalendarDays size={14} className="text-primary-blue" />
                    {isLesson ? formatDate(lessonAt) : deliveryDays ? `${deliveryDays} أيام` : "—"}
                  </strong>
                </div>
                <div>
                  <span className="mb-1 block text-[10px] text-[#8990A0] dark:text-text-muted">نوع الجلسة</span>
                  <strong className="inline-flex items-center gap-1 text-xs text-[#234477] dark:text-text-primary">
                    <MapPin size={14} className="text-primary-blue" />
                    {sessionType === "IN_PERSON" ? "شخصياً (In Person)" : "عبر الإنترنت (Online)"}
                  </strong>
                </div>
              </div>

              {hasIncomingOffer && (
                <div
                  className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-start"
                  onClick={(event) => event.stopPropagation()}
                >
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    disabled={declineOfferMutation.isPending}
                    onClick={() => declineOfferMutation.mutate(req.id)}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#E6DADA] dark:border-red-900/60 bg-white dark:bg-surface px-5 text-xs font-bold text-[#B34A4A] dark:text-red-300 transition hover:bg-red-50 dark:hover:bg-red-950/40 disabled:opacity-50 cursor-pointer"
                  >
                    <X size={14} /> رفض العرض
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    disabled={acceptMutation.isPending}
                    onClick={() => acceptMutation.mutate(req.id)}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#12377F] dark:bg-primary-blue px-5 text-xs font-bold text-white transition hover:bg-[#0D2B68] dark:hover:opacity-90 disabled:opacity-50 cursor-pointer"
                  >
                    <Check size={14} /> قبول العرض
                  </motion.button>
                </div>
              )}

              {accepted && agreementId && (
                <div className="flex justify-start">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate(`/agreements/${agreementId}`)}
                    className="rounded-xl bg-[#12377F] dark:bg-primary-blue px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0D2B68] dark:hover:opacity-90 cursor-pointer"
                  >
                    عرض تفاصيل الاتفاقية
                  </motion.button>
                </div>
              )}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

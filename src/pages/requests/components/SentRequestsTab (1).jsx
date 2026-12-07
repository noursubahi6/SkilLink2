import { useNavigate } from "react-router-dom";
import { useRequestActions } from "../../../hooks/requests/useRequests";
import BrandLoader from "../../../components/ui/BrandLoader";
import { Clock, Calendar, MapPin, CheckCircle2, XCircle, Hourglass, Sparkles, ArrowUpLeft } from "lucide-react";

const getPartnerInfo = (req) => {
  const partner = req?.provider || req?.receiver || req?.targetUser || req?.user || {};

  const name = partner?.name || partner?.fullName || req?.providerName || req?.receiverName || "مستخدم Skillink";

  const bio = partner?.bio || partner?.about || partner?.headline || req?.providerBio || req?.bio || "";

  const avatarUrl = partner?.avatarUrl || partner?.avatar || "";
  const location = partner?.location || "";

  return { name, bio, avatarUrl, location };
};

const getSkillLabel = (req) =>
  req?.skill?.description || req?.skill?.title || req?.skill?.name || req?.skill?.category?.name || "مهارة متبادلة";

const formatArabicDayLabel = (rawDate) => {
  if (!rawDate) return "اليوم";
  const dateObj = new Date(rawDate);
  if (Number.isNaN(dateObj.getTime())) return "اليوم";

  const now = new Date();
  const isToday =
    dateObj.getFullYear() === now.getFullYear() &&
    dateObj.getMonth() === now.getMonth() &&
    dateObj.getDate() === now.getDate();

  if (isToday) return "اليوم";

  return dateObj.toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const getOfferSummary = (req) => {
  const offer = req?.offer || {};
  const hours = offer?.hours ?? req?.offeredHours ?? req?.hours ?? 2;

  const rawDeliveryDate =
    offer?.lessonAt || offer?.deliveryDate || req?.lessonAt || req?.offeredDeliveryDate || req?.deliveryDate || "";

  const deliveryType =
    offer?.sessionType || offer?.deliveryType || req?.offerSessionType || req?.offeredDeliveryType || req?.deliveryType || "ONLINE";

  const formattedDate = rawDeliveryDate
    ? new Date(rawDeliveryDate).toLocaleDateString("ar-EG", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "موعد مرن";

  const deliveryTypeLabel = deliveryType === "IN_PERSON" ? "شخصياً" : "عبر الإنترنت";

  return { hours, formattedDate, deliveryTypeLabel };
};

export default function SentRequestsTab({ requests, isLoading }) {
  const navigate = useNavigate();
  const { acceptMutation } = useRequestActions();

  const handleAcceptOffer = (event, requestId) => {
    event.stopPropagation();
    acceptMutation.mutate(requestId, {
      onSuccess: (createdAgreement) => {
        const returnedAgreementId =
          (createdAgreement && typeof createdAgreement === "object" &&
            (createdAgreement.id || createdAgreement.agreementId || createdAgreement.agreement?.id || createdAgreement.data?.id)) ||
          (typeof createdAgreement === "string" && /^\d+$/.test(createdAgreement) ? createdAgreement : null);
        // If the API response does not expose the new agreement id, the detail page
        // resolves this request id through the refreshed GET /agreements list.
        navigate(`/agreements/${returnedAgreementId || requestId}`);
      },
    });
  };

  if (isLoading) {
  return <BrandLoader text="جاري تحميل الطلبات الصادرة..." />;
}

  if (!requests.length) {
    return (
      <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-8 text-center text-xs text-text-muted shadow-2xs">
        لم تقم بإرسال أي طلبات تبادل بعد.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {requests.map((req) => {
        const { name, bio, avatarUrl, location } = getPartnerInfo(req);
        const skillLabel = getSkillLabel(req);
        const dayLabel = formatArabicDayLabel(req.createdAt);
        const { hours, formattedDate, deliveryTypeLabel } = getOfferSummary(req);
        const initial = name.trim().charAt(0) || "م";
        const status = (req.status || "PENDING").toUpperCase();

        const isAccepted = status === "ACCEPTED" || status === "APPROVED";
        const isRejected = status === "REJECTED" || status === "DECLINED";
        const hasOffer = Boolean(
          ["OFFERED", "OFFER_SENT", "WAITING_FOR_ACCEPTANCE"].includes(status) ||
          req?.offer?.hours != null ||
          req?.offer?.type != null ||
          req?.offerHours != null ||
          req?.offeredHours != null ||
          req?.offerSessionType ||
          req?.lessonAt ||
          req?.offer?.lessonAt
        );
        const canAcceptOffer = hasOffer && !isAccepted && !isRejected && status !== "CANCELLED";
        const targetAgreementId = req?.agreement?.id || req?.agreementId || req?.id;

        const handleCardClick = () => {
          if (isAccepted && targetAgreementId) {
            navigate(`/agreements/${targetAgreementId}`);
          }
        };

        let statusBadge = (
          <span className="inline-flex items-center gap-1 whitespace-nowrap font-sans text-[11px] font-bold text-amber-900 bg-golden-yellow/25 px-3 py-1 rounded-full w-fit shrink-0">
            <Hourglass className="w-3.5 h-3.5 shrink-0" />
            <span>قيد الانتظار</span>
          </span>
        );

        if (isAccepted) {
          statusBadge = (
            <span className="inline-flex items-center gap-1 whitespace-nowrap font-sans text-[11px] font-bold text-success bg-success/15 px-3 py-1 rounded-full w-fit shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>تم قبول العرض</span>
            </span>
          );
        } else if (isRejected) {
          statusBadge = (
            <span className="inline-flex items-center gap-1 whitespace-nowrap font-sans text-[11px] font-bold text-error bg-error/15 px-3 py-1 rounded-full w-fit shrink-0">
              <XCircle className="w-3.5 h-3.5 shrink-0" />
              <span>تم رفض العرض</span>
            </span>
          );
        }

        return (
          <div
            key={req.id}
            onClick={handleCardClick}
            role={isAccepted ? "button" : undefined}
            tabIndex={isAccepted ? 0 : undefined}
            onKeyDown={(e) => {
              if (isAccepted && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                handleCardClick();
              }
            }}
            className={`bg-surface-elevated border border-border-subtle rounded-2xl sm:rounded-[20px] p-4 sm:p-6 flex flex-col justify-between gap-4 shadow-2xs transition-all ${
              isAccepted ? "cursor-pointer hover:border-primary-blue/50 hover:shadow-md group" : ""
            }`}
          >
            <div className="flex flex-col gap-3">
              {/* الاسم، التاريخ، وحالة الطلب */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 sm:gap-3">
                <div className="flex items-center gap-3">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={name}
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border border-border-subtle shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-golden-yellow text-primary-blue font-heading font-bold text-sm sm:text-base flex items-center justify-center shrink-0">
                      {initial}
                    </div>
                  )}

                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-heading text-sm sm:text-base font-bold text-primary-blue m-0 group-hover:underline">
                        {name}
                      </h3>
                      {isAccepted && (
                        <ArrowUpLeft className="w-4 h-4 text-primary-blue opacity-70 group-hover:opacity-100 shrink-0" />
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 font-sans text-[11px] text-text-muted mt-0.5">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-primary-blue/70 shrink-0" />
                        {dayLabel}
                      </span>
                      {location && <span>• {location}</span>}
                    </div>
                  </div>
                </div>

                {statusBadge}
              </div>

              {/* البايو */}
              {bio && (
                <p className="font-sans text-xs text-text-secondary bg-surface border border-border-subtle rounded-xl px-3.5 py-2.5 m-0 leading-relaxed">
                  {bio}
                </p>
              )}

              {/* المهارة ووصف الطلب */}
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-bold text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full w-fit max-w-full">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{skillLabel}</span>
                </span>

                <p className="font-sans text-xs sm:text-sm text-text-secondary m-0 leading-relaxed">
                  {req.description || "طلب تبادل مهارة"}
                </p>
              </div>
            </div>

            {/* تفاصيل العرض المختار */}
            <div className="bg-surface border border-border-subtle rounded-2xl p-3.5 sm:p-4 flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-heading text-xs font-bold text-primary-blue">تفاصيل العرض</span>
                {isAccepted && (
                  <span className="font-sans text-[11px] font-bold text-primary-blue">عرض تفاصيل الاتفاقية ←</span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2 sm:gap-4 text-xs font-sans text-text-secondary">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-primary-blue shrink-0" />
                  {hours} ساعات
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-primary-blue shrink-0" />
                  {formattedDate}
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary-blue shrink-0" />
                  {deliveryTypeLabel}
                </span>
              </div>
            </div>

            {canAcceptOffer && (
              <div className="flex flex-col gap-2 pt-1" onClick={(event) => event.stopPropagation()}>
                <button
                  type="button"
                  onClick={(event) => handleAcceptOffer(event, req.id)}
                  disabled={acceptMutation.isPending}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-fit sm:min-w-44 rounded-xl bg-primary-blue px-5 py-3 font-sans text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {acceptMutation.isPending ? "جارٍ قبول العرض..." : "قبول العرض ✓"}
                </button>
                {acceptMutation.isError && (
                  <p role="alert" className="m-0 text-xs text-red-600">
                    {acceptMutation.error?.response?.data?.message || acceptMutation.error?.message || "تعذر قبول العرض، حاولي مجدداً."}
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

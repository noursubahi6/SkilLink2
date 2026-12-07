import { useEffect, useState } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";
import {
  useAgreementDetail,
  useAgreementsList,
  useAgreementActions,
} from "../../hooks/agreements/useAgreements";
import Button from "../../components/ui/Button";
import BrandLoader from "../../components/ui/BrandLoader";
import RateExperienceModal from "./components/RateExperienceModal";
import LessonAgreementOverview from "./components/LessonAgreementOverview";
import ServiceAgreementOverview from "./components/ServiceAgreementOverview";
import {
  Clock,
  Calendar,
  MapPin,
  Check,
  Star,
  Phone,
  Sparkles,
  Copy,
  CheckCircle2,
} from "lucide-react";

const formatArabicDate = (rawDate) => {
  if (!rawDate) return null;
  const d = new Date(rawDate);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export default function AgreementDetailPage() {
  const { agreementId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = useAuthStore((s) => s.user);

  const [copiedPhone, setCopiedPhone] = useState(false);
  const [isRatingOpen, setIsRatingOpen] = useState(false);

  const { data: fetchedAgreement, isLoading } = useAgreementDetail(agreementId);
  const { data: agreementsList = [] } = useAgreementsList();

  const matchedFromList = Array.isArray(agreementsList)
    ? agreementsList.find(
        (item) =>
          String(item?.id) === String(agreementId) ||
          String(item?.requestId) === String(agreementId) ||
          String(item?.request?.id) === String(agreementId)
      )
    : null;

  const stateAgreement = location.state?.agreement || null;
  const rawAgreement = fetchedAgreement || matchedFromList || stateAgreement;

  const resolvedAgreementId =
    fetchedAgreement?.id ||
    matchedFromList?.id ||
    (stateAgreement?.id && String(stateAgreement.id) !== String(agreementId)
      ? stateAgreement.id
      : null) ||
    agreementId;

  const agreement = rawAgreement
    ? { ...rawAgreement, id: resolvedAgreementId }
    : null;

  useEffect(() => {
    if (
      matchedFromList?.id &&
      String(matchedFromList.id) !== String(agreementId)
    ) {
      navigate(`/agreements/${matchedFromList.id}`, {
        replace: true,
        state: location.state,
      });
    }
  }, [matchedFromList?.id, agreementId, navigate, location.state]);

  const { deliverMutation, confirmMutation } =
    useAgreementActions(resolvedAgreementId);

  if (isLoading && !agreement) {
    return (
      <main
        dir="rtl"
        className="py-16 bg-surface min-h-screen flex items-center justify-center"
      >
        <BrandLoader text="جاري تحميل تفاصيل الاتفاقية..." />
      </main>
    );
  }

  if (!agreement) {
    return (
      <main
        dir="rtl"
        className="py-16 bg-surface min-h-screen flex items-center justify-center"
      >
        <p className="font-sans text-sm text-text-muted">
          لم يتم العثور على هذه الاتفاقية.
        </p>
      </main>
    );
  }

  const isCurrentUserProvider =
    currentUser?.id && String(agreement.providerId) === String(currentUser.id);
  const partner = isCurrentUserProvider
    ? agreement.student || agreement.requester || {}
    : agreement.provider || agreement.receiver || {};

  const partnerName = location.state?.partnerName || partner.name || "عضو مهارة";
  const partnerRoleLabel = isCurrentUserProvider
    ? "طالب الخدمة"
    : "مقدّم الخدمة";
  const partnerId = partner.id;
  const partnerAvatar = partner.avatarUrl || "";
  const partnerPhone = partner.phone || "";
  const ratingAvg = Number(partner.ratingAverage ?? 0).toFixed(1);

  const hoursCount = Number(agreement.hours ?? agreement.offer?.hours ?? 0);
  const status = (agreement.status || "ACTIVE").toUpperCase();

  const skillName =
    location.state?.skillName ||
    agreement.skill?.title ||
    agreement.skill?.description ||
    agreement.skill?.category?.name ||
    agreement.request?.skill?.title ||
    agreement.request?.skill?.description ||
    "مهارة تبادل";

  const rawSessionType =
    agreement.sessionType ||
    agreement.deliveryType ||
    agreement.request?.offerSessionType ||
    "ONLINE";
  const deliveryTypeLabel =
    rawSessionType === "IN_PERSON" ? "شخصياً" : "عبر الإنترنت";

  const createdDateStr = formatArabicDate(agreement.createdAt) || "";
  const deliveryDateStr = formatArabicDate(agreement.deliveryDate) || "غير محدد";
  const deliveredAtStr = formatArabicDate(agreement.deliveredAt);
  const confirmedAtStr = formatArabicDate(agreement.confirmedAt);
  const descriptionText =
    agreement.description || agreement.request?.description || "";

  const agreementType = String(
    location.state?.agreementType ||
      agreement.type ||
      agreement.offer?.type ||
      agreement.request?.type ||
      agreement.request?.offer?.type ||
      ""
  ).toUpperCase();

  const isLessonAgreement =
    agreementType === "LESSON" ||
    Boolean(
      agreement.lessonAt ||
        agreement.offer?.lessonAt ||
        agreement.request?.lessonAt ||
        agreement.request?.offer?.lessonAt
    );

  const isServiceAgreement =
    !isLessonAgreement &&
    (agreementType === "SERVICE" ||
      Boolean(
        agreement.deliveryDays ||
          agreement.offer?.deliveryDays ||
          agreement.request?.deliveryDays ||
          agreement.request?.offer?.deliveryDays
      ));

  if (isLessonAgreement) {
    return (
      <LessonAgreementOverview
        agreement={agreement}
        partnerName={partnerName}
        skillName={skillName}
      />
    );
  }

  if (isServiceAgreement) {
    return (
      <ServiceAgreementOverview
        agreement={agreement}
        partnerName={partnerName}
        skillName={skillName}
      />
    );
  }

  const isDeliveredOrBeyond =
    status === "DELIVERED" || status === "COMPLETED" || status === "DISPUTED";
  const isCompleted = status === "COMPLETED";

  const statusPillText =
    status === "COMPLETED"
      ? "مؤكد ومكتمل"
      : status === "DELIVERED"
        ? "بانتظار تأكيدك"
        : status === "DISPUTED"
          ? "قيد المراجعة (نزاع)"
          : "قيد التنفيذ";

  const handleCopyPhone = () => {
    if (!partnerPhone) return;
    navigator.clipboard.writeText(partnerPhone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleConfirmReceipt = () => {
    confirmMutation.mutate(agreement.id, {
      onSuccess: () => {
        setIsRatingOpen(true);
      },
    });
  };

  return (
    <main
      dir="rtl"
      className="bg-surface min-h-screen pb-16 transition-colors duration-200"
    >
      <div className="skillink-container pt-6 flex flex-col gap-6">
        <nav aria-label="مسار الصفحة" className="font-sans text-xs text-text-muted">
          <Link to="/requests" className="hover:text-primary-blue">
            طلباتي
          </Link>
          <span className="mx-1.5">‹</span>
          <span>الاتفاقيات</span>
          <span className="mx-1.5">‹</span>
          <span className="font-bold text-primary-blue">تفاصيل الاتفاقية</span>
        </nav>

        <section className="flex flex-col gap-2">
          <span className="px-3.5 py-1 rounded-full bg-golden-yellow text-[#0B2D7A] font-sans text-[11px] font-bold w-fit">
            {statusPillText}
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-primary-blue m-0">
            تفاصيل الاتفاقية
          </h1>
          <p className="font-sans text-xs sm:text-sm text-text-secondary m-0">
            اتفاقية تبادل مع {partnerName} • رقم الاتفاقية #{agreement.id}
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 flex flex-col gap-5">
            <div className="bg-surface-elevated border border-border-subtle rounded-[20px] p-6 sm:p-8 flex flex-col gap-6 shadow-2xs">
              <h3 className="font-heading text-lg font-bold text-primary-blue m-0">
                حالة الاتفاقية
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-border-subtle text-center">
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-9 h-9 rounded-full bg-primary-blue text-white flex items-center justify-center">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <span className="font-sans text-xs font-bold text-primary-blue">
                    مقبول
                  </span>
                  {createdDateStr && (
                    <span className="font-sans text-[10px] text-text-muted">
                      {createdDateStr}
                    </span>
                  )}
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-9 h-9 rounded-full bg-primary-blue text-white flex items-center justify-center">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <span className="font-sans text-xs font-bold text-primary-blue">
                    ساعات محجوزة
                  </span>
                  <span className="font-sans text-[10px] text-text-muted">
                    {String(hoursCount).padStart(2, "0")}:00 ساعة
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center ${
                      status === "DELIVERED"
                        ? "bg-golden-yellow text-[#0B2D7A]"
                        : isCompleted
                          ? "bg-primary-blue text-white"
                          : "bg-surface border border-border-subtle text-text-muted"
                    }`}
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <span
                    className={`font-sans text-xs font-bold ${
                      isDeliveredOrBeyond ? "text-primary-blue" : "text-text-muted"
                    }`}
                  >
                    تم التسليم
                  </span>
                  {deliveredAtStr && (
                    <span className="font-sans text-[10px] text-text-muted">
                      {deliveredAtStr}
                    </span>
                  )}
                  {status === "DELIVERED" && (
                    <span className="px-2 py-0.5 rounded-full bg-golden-yellow text-[#0B2D7A] font-sans text-[9px] font-bold">
                      الحالة الحالية
                    </span>
                  )}
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-sans text-xs font-bold ${
                      isCompleted
                        ? "bg-success text-white"
                        : "bg-surface border border-border-subtle text-text-muted"
                    }`}
                  >
                    {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : "4"}
                  </div>
                  <span
                    className={`font-sans text-xs font-bold ${
                      isCompleted ? "text-success" : "text-text-muted"
                    }`}
                  >
                    مؤكد
                  </span>
                  <span className="font-sans text-[10px] text-text-muted">
                    {isCompleted ? confirmedAtStr || "مكتمل" : "بانتظار تأكيدك"}
                  </span>
                </div>
              </div>

              {!isCompleted ? (
                <div className="bg-surface border border-border-subtle rounded-2xl p-5 flex flex-col items-center text-center gap-4">
                  <p className="font-sans text-xs text-text-secondary m-0 leading-relaxed max-w-lg">
                    {status === "ACTIVE"
                      ? `الاتفاقية جارية الآن مع ${partnerName}. عند إتمام العمل يمكن لمقدّم الخدمة تسليم العمل لتأكيده.`
                      : `سلّم ${partnerName} العمل، راجعه ثم أكّد الاستلام لتنتقل الساعات إليه. إن لم ترد خلال 3 أيام يُؤكَّد الاستلام تلقائياً.`}
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md">
                    {status === "ACTIVE" && isCurrentUserProvider && (
                      <Button
                        size="md"
                        onClick={() => deliverMutation.mutate(agreement.id)}
                        disabled={deliverMutation.isPending}
                        className="w-full !rounded-xl !bg-primary-blue !text-white hover:opacity-90"
                      >
                        {deliverMutation.isPending
                          ? "جاري التسليم..."
                          : "تسليم العمل"}
                      </Button>
                    )}

                    {status !== "DISPUTED" && (
                      <>
                        <Button
                          size="md"
                          onClick={handleConfirmReceipt}
                          disabled={confirmMutation.isPending}
                          className="w-full sm:flex-1 !rounded-xl !bg-primary-blue !text-white hover:opacity-90"
                        >
                          {confirmMutation.isPending
                            ? "جاري التأكيد..."
                            : "✓ تأكيد الاستلام"}
                        </Button>

                        <Button
                          size="md"
                          onClick={() =>
                            navigate(`/disputes?agreementId=${agreement.id}`)
                          }
                          className="w-full sm:flex-1 !rounded-xl border border-border-strong !bg-surface-elevated !text-primary-blue hover:!bg-surface"
                        >
                          اعتراض على التسليم
                        </Button>
                      </>
                    )}
                  </div>

                  <span className="font-sans text-[10px] text-text-muted">
                    عند الاعتراض تبقى الساعات محجوزة ويراجع فريق الدعم الحالة ويصدر قراراً نهائياً.
                  </span>
                </div>
              ) : (
                <div className="bg-success/10 border border-success/25 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="font-sans text-xs font-bold text-success">
                    تم تأكيد استلام الخدمة وتحويل الساعات بنجاح.
                  </span>
                  <Button
                    size="sm"
                    onClick={() => setIsRatingOpen(true)}
                    className="!rounded-xl !bg-primary-blue !text-white"
                  >
                    قيّم تجربتك مع {partnerName}
                  </Button>
                </div>
              )}
            </div>

            <div className="bg-surface-elevated border border-border-subtle rounded-[20px] p-6 sm:p-8 flex flex-col gap-5 shadow-2xs">
              <h3 className="font-heading text-lg font-bold text-primary-blue m-0">
                بيانات الاتفاقية
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-blue/10 text-primary-blue flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-sans text-[11px] text-text-muted">
                      الخدمة
                    </span>
                    <strong className="font-sans text-xs sm:text-sm text-primary-blue">
                      {skillName}
                    </strong>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-blue/10 text-primary-blue flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-sans text-[11px] text-text-muted">
                      الساعات
                    </span>
                    <strong
                      className="font-sans text-xs sm:text-sm text-primary-blue"
                      dir="ltr"
                    >
                      {String(hoursCount).padStart(2, "0")}:00 ساعة
                    </strong>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-blue/10 text-primary-blue flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-sans text-[11px] text-text-muted">
                      موعد التسليم
                    </span>
                    <strong className="font-sans text-xs sm:text-sm text-primary-blue">
                      {deliveryDateStr}
                    </strong>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-blue/10 text-primary-blue flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-sans text-[11px] text-text-muted">
                      نوع الجلسة
                    </span>
                    <strong className="font-sans text-xs sm:text-sm text-primary-blue">
                      {deliveryTypeLabel}
                    </strong>
                  </div>
                </div>
              </div>

              {descriptionText && (
                <div className="border-t border-border-subtle pt-4">
                  <span className="block font-sans text-[11px] text-text-muted mb-1">
                    وصف الطلب
                  </span>
                  <p className="font-sans text-xs sm:text-sm text-text-secondary m-0 leading-relaxed">
                    {descriptionText}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="bg-surface-elevated border border-border-subtle rounded-[20px] p-6 flex flex-col gap-5 shadow-2xs">
              <div className="flex items-center gap-4">
                {partnerAvatar ? (
                  <img
                    src={partnerAvatar}
                    alt={partnerName}
                    className="w-14 h-14 rounded-full object-cover border border-border-subtle shrink-0"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-primary-blue text-white font-heading font-bold text-lg flex items-center justify-center shrink-0">
                    {partnerName.charAt(0)}
                  </div>
                )}
                <div>
                  <h3 className="font-heading text-base font-bold text-primary-blue m-0">
                    {partnerName}
                  </h3>
                  <div className="flex items-center gap-1.5 font-sans text-xs text-text-muted mt-1">
                    <Star className="w-3.5 h-3.5 fill-golden-yellow text-golden-yellow" />
                    <strong className="text-text-primary">{ratingAvg}</strong>
                    <span>• {partnerRoleLabel}</span>
                  </div>
                </div>
              </div>

              <div className="bg-surface border border-border-subtle rounded-xl p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-primary-blue/10 text-primary-blue flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block font-sans text-[11px] text-text-muted">
                        رقم الهاتف للتواصل
                      </span>
                      <span
                        dir="ltr"
                        className="font-sans text-xs font-bold text-primary-blue"
                      >
                        {partnerPhone || "غير مسجل"}
                      </span>
                    </div>
                  </div>

                  {partnerPhone && (
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="inline-flex items-center gap-1 text-xs font-bold text-primary-blue hover:opacity-80 bg-transparent border-0 cursor-pointer"
                    >
                      {copiedPhone ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedPhone ? "تم النسخ" : "نسخ"}</span>
                    </button>
                  )}
                </div>

                <span className="font-sans text-[10px] text-text-muted">
                  يظهر الرقم لأن الاتفاقية مقبولة. التواصل يتم عبر الهاتف.
                </span>
              </div>

              {partnerId && (
                <Button
                  to={`/users/${partnerId}`}
                  size="md"
                  className="w-full !rounded-xl border border-border-strong !bg-surface-elevated !text-primary-blue hover:!bg-surface"
                >
                  عرض الملف الشخصي ‹
                </Button>
              )}
            </div>

            <div className="bg-primary-blue text-white rounded-[20px] p-6 flex flex-col gap-3 shadow-md">
              <div className="flex items-center justify-between">
                <span className="font-sans text-xs text-white/80">
                  ساعات محجوزة
                </span>
                <div className="w-8 h-8 rounded-full bg-golden-yellow text-[#0B2D7A] flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
              </div>
              <div
                className="font-heading text-3xl font-extrabold text-golden-yellow"
                dir="ltr"
              >
                {String(hoursCount).padStart(2, "0")}:00 ساعة
              </div>
              <span className="font-sans text-[11px] text-white/75">
                تُنقل إلى رصيد {partnerName} عند تأكيدك للاستلام.
              </span>
            </div>
          </div>
        </div>
      </div>

      <RateExperienceModal
        isOpen={isRatingOpen}
        onClose={() => setIsRatingOpen(false)}
        agreementId={agreement.id}
        partnerId={partnerId}
        partnerName={partnerName}
        skillName={skillName}
      />
    </main>
  );
}
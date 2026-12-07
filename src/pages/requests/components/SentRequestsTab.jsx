import { useNavigate } from "react-router-dom";
import BrandLoader from "../../../components/ui/BrandLoader";
import { useRequestActions } from "../../../hooks/requests/useRequests";
import { CalendarDays, Clock3, MapPin, GraduationCap, Wrench, Check, X, Hourglass } from "lucide-react";

const getPartner = (req) => req?.provider || req?.receiver || req?.targetUser || req?.user || {};
const getName = (req) => {
  const partner = getPartner(req);
  return partner?.name || partner?.fullName || req?.providerName || req?.receiverName || "مستخدم Skillink";
};
const getSkill = (req) => req?.skill?.description || req?.skill?.title || req?.skill?.name || req?.skill?.category?.name || "مهارة متبادلة";
const getOffer = (req) => req?.offer || req?.sentOffer || req || {};
const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("ar-EG", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
};

export default function SentRequestsTab({ requests = [], isLoading }) {
  const navigate = useNavigate();
  const { acceptMutation, declineOfferMutation } = useRequestActions();
  if (isLoading) return <BrandLoader text="جاري تحميل الطلبات الصادرة..." />;
  if (!requests.length) return <div className="rounded-2xl border border-[#E8E6DE] bg-white p-10 text-center text-sm text-[#7A8499] shadow-sm">لم تقم بإرسال أي طلبات بعد.</div>;

  return (
    <div className="flex flex-col gap-4">
      {requests.map((req) => {
        const partnerName = getName(req);
        const offer = getOffer(req);
        const status = String(req.status || "PENDING").toUpperCase();
        const accepted = ["ACCEPTED", "APPROVED"].includes(status);
        const rejected = ["REJECTED", "DECLINED"].includes(status);
        const hasIncomingOffer = !accepted && !rejected && ( ["OFFERED", "OFFER_SENT", "WAITING_FOR_RESPONSE"].includes(status) || Boolean(req.offer || req.receivedOffer || req.offerHours != null) );
        const type = String(offer.type || req.offerType || req.type || "SERVICE").toUpperCase();
        const isLesson = type === "LESSON";
        const hours = offer.hours ?? req.offeredHours ?? req.offerHours ?? req.hours ?? "—";
        const deliveryDays = offer.deliveryDays ?? req.deliveryDays ?? req.offerDeliveryDays;
        const lessonAt = offer.lessonAt || req.lessonAt || req.offerLessonAt;
        const sessionType = offer.sessionType || req.sessionType || req.offerSessionType || "ONLINE";
        const agreementId = req?.agreement?.id || req?.agreementId;

        return (
          <article key={req.id} className="rounded-[20px] border border-[#E7E8ED] bg-white p-5 shadow-[0_5px_18px_rgba(19,43,92,0.07)] sm:px-6 sm:py-5">
            <div className="flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#12377F] text-base font-extrabold text-white">{partnerName.trim().charAt(0) || "م"}</div>
                  <div className="min-w-0">
                    <h3 className="m-0 text-sm font-extrabold text-[#173779] sm:text-base">{partnerName}</h3>
                    <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#9299A8]"><CalendarDays size={12} />{req.createdAt ? formatDate(req.createdAt) : ""}</span>
                  </div>
                </div>
                {accepted ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-700"><Check size={13} /> تم قبول العرض</span>
                ) : rejected ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-red-50 px-3 py-1.5 text-[11px] font-bold text-red-700"><X size={13} /> تم رفض العرض</span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FFF3C9] px-3 py-1.5 text-[11px] font-bold text-[#866500]"><Hourglass size={13} /> بانتظار الرد</span>
                )}
              </div>

              <p className="m-0 text-xs leading-7 text-[#7D879D] sm:text-sm">{req.description || "طلب تبادل مهارة"}</p>

              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#EEEBDD] bg-[#F5F2E7] p-4 sm:grid-cols-4">
                <div><span className="mb-1 block text-[10px] text-[#8990A0]">نوع العرض</span><strong className="inline-flex items-center gap-1 text-xs text-[#234477]">{isLesson ? <GraduationCap size={14} /> : <Wrench size={14} />}{isLesson ? "درس (Lesson)" : "خدمة (Service)"}</strong></div>
                <div><span className="mb-1 block text-[10px] text-[#8990A0]">عدد الساعات</span><strong className="inline-flex items-center gap-1 text-xs text-[#234477]"><Clock3 size={14} />{hours} {hours === "—" ? "" : "ساعة"}</strong></div>
                <div><span className="mb-1 block text-[10px] text-[#8990A0]">{isLesson ? "موعد الدرس" : "مدة التسليم"}</span><strong className="inline-flex items-center gap-1 text-xs text-[#234477]"><CalendarDays size={14} />{isLesson ? formatDate(lessonAt) : deliveryDays ? `${deliveryDays} أيام` : "—"}</strong></div>
                <div><span className="mb-1 block text-[10px] text-[#8990A0]">نوع الجلسة</span><strong className="inline-flex items-center gap-1 text-xs text-[#234477]"><MapPin size={14} />{sessionType === "IN_PERSON" ? "شخصياً (In Person)" : "عبر الإنترنت (Online)"}</strong></div>
              </div>

              {hasIncomingOffer && (
                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-start" onClick={(event) => event.stopPropagation()}>
                  <button type="button" disabled={declineOfferMutation.isPending} onClick={() => declineOfferMutation.mutate(req.id)} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#E6DADA] bg-white px-5 text-xs font-bold text-[#B34A4A] transition hover:bg-red-50 disabled:opacity-50"><X size={14} /> رفض العرض</button>
                  <button type="button" disabled={acceptMutation.isPending} onClick={() => acceptMutation.mutate(req.id)} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#12377F] px-5 text-xs font-bold text-white transition hover:bg-[#0D2B68] disabled:opacity-50"><Check size={14} /> قبول العرض</button>
                </div>
              )}
              {accepted && agreementId && <div className="flex justify-start"><button type="button" onClick={() => navigate(`/agreements/${agreementId}`)} className="rounded-xl bg-[#12377F] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0D2B68]">عرض تفاصيل الاتفاقية</button></div>}
            </div>
          </article>
        );
      })}
    </div>
  );
}

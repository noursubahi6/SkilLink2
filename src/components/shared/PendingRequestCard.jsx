import Button from "../ui/Button";

export default function PendingRequestCard({
  request,
  onReject,
  isRejecting = false,
}) {
  const senderName =
    request.partner?.name ||
    request.requester?.name ||
    request.sender?.name ||
    request.fromUser?.name ||
    request.recipient?.name ||
    request.receiver?.name ||
    request.toUser?.name ||
    request.provider?.name ||
    request.user?.name ||
    request.partnerName ||
    request.requesterName ||
    request.senderName ||
    request.name ||
    "عضو مهتم";

  const avatarUrl =
    request.partner?.avatarUrl ||
    request.partner?.avatar ||
    request.requester?.avatarUrl ||
    request.requester?.avatar ||
    request.sender?.avatarUrl ||
    request.sender?.avatar ||
    request.fromUser?.avatarUrl ||
    request.fromUser?.avatar ||
    request.recipient?.avatarUrl ||
    request.recipient?.avatar ||
    request.user?.avatarUrl ||
    request.user?.avatar ||
    request.avatarUrl ||
    request.avatar;

  const initial = senderName.trim().charAt(0) || "ع";

  const description =
    request.description ||
    request.message ||
    request.skill?.description ||
    request.skill?.title ||
    "طلب تبادل مهارة";

  const isOffer = request.status === "OFFER_SENT";
  const isOutgoing = request.direction === "SENT";

  const badgeText = isOffer
    ? "عرض بانتظار قبولك"
    : isOutgoing
    ? "بانتظار ردها"
    : "تنتظر ردك";

  const badgeStyle = isOutgoing
    ? "bg-sky-100 text-primary-blue"
    : "bg-golden-yellow/25 text-amber-800";

  const primaryBtnLabel = isOffer
    ? "مراجعة العرض"
    : isOutgoing
    ? "عرض الطلب"
    : "مراجعة الطلب";

  return (
    <article
      dir="rtl"
      className="bg-surface-elevated border border-border-subtle rounded-[18px] p-4 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={senderName}
            className="w-12 h-12 rounded-full object-cover shrink-0 border border-border-subtle"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-sky-100 text-primary-blue font-sans font-bold text-sm flex items-center justify-center shrink-0">
            {initial}
          </div>
        )}

        <div className="min-w-0">
          <h3 className="font-sans text-sm sm:text-base font-bold text-text-primary m-0 truncate">
            {senderName}
          </h3>
          <p className="font-sans text-xs text-text-muted m-0 mt-0.5 truncate">
            {description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <span
          className={`font-sans text-[11px] font-bold px-2.5 py-1 rounded-lg ${badgeStyle}`}
        >
          {badgeText}
        </span>
        <span className="font-sans text-[11px] text-text-muted">
          {request.timeAgo || "منذ يومين"}
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Button
          to={`/requests?requestId=${request.id}`}
          size="sm"
          className={
            isOutgoing
              ? "!rounded-xl border border-border-strong !bg-surface-elevated !text-text-primary hover:!bg-surface"
              : "!rounded-xl !bg-primary-blue !text-white hover:opacity-90"
          }
        >
          {primaryBtnLabel}
        </Button>

        <Button
          size="sm"
          disabled={isRejecting}
          onClick={() => onReject?.(request.id)}
          className="!px-2.5 !bg-transparent !text-text-muted hover:!text-error"
        >
          {isOutgoing ? "إلغاء الطلب" : "رفض"}
        </Button>
      </div>
    </article>
  );
}
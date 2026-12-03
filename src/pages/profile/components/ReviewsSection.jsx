import { Star } from "lucide-react";
import { useUserRatings } from "../../../hooks/ratings/useRatings";

export default function ReviewsSection({
  userId,
  ratingAverage = 0,
  ratingCount = 0,
}) {
  const { data: ratingsData, isLoading } = useUserRatings(userId);

  const items = Array.isArray(ratingsData?.items) ? ratingsData.items : [];
  const totalReviews = ratingsData?.meta?.total ?? items.length ?? ratingCount;
  const rawAverage = ratingsData?.average ?? ratingAverage ?? 0;
  const displayAverage = Number(rawAverage) > 0 ? Number(rawAverage).toFixed(1) : "0.0";

  // حساب توزيع النجوم (من 5 إلى 1)
  const ratingBars = [5, 4, 3, 2, 1].map((starNum) => {
    const count = items.filter(
      (r) => Math.round(Number(r.stars || r.rating)) === starNum
    ).length;
    const percent = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
    return { stars: starNum, count, percent };
  });

  return (
    <section
      dir="rtl"
      className="bg-surface-elevated border border-border-subtle rounded-[16px] p-6 flex flex-col gap-6"
    >
      <h2 className="font-heading text-lg font-bold text-primary-blue m-0">
        التقييمات
      </h2>

      {/* ملخص التقييم وأشرطة النجوم */}
      <div className="flex flex-col sm:flex-row items-center gap-6 pb-4 border-b border-border-subtle">
        <div className="flex flex-col items-center justify-center sm:w-40 shrink-0 text-center">
          <div className="flex items-baseline gap-1">
            <span className="font-sans text-4xl font-extrabold text-primary-blue">
              {displayAverage}
            </span>
            <span className="font-sans text-xs text-text-muted">من 5</span>
          </div>

          <div className="flex items-center gap-0.5 my-1.5 text-golden-yellow">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                className={`w-4 h-4 ${
                  n <= Math.round(Number(displayAverage))
                    ? "fill-golden-yellow text-golden-yellow"
                    : "text-border-subtle"
                }`}
              />
            ))}
          </div>

          <span className="font-sans text-xs text-text-muted">
            {totalReviews} تقييماً
          </span>
        </div>

        {/* أشرطة التوزيع 5 -> 1 */}
        <div className="flex-1 w-full flex flex-col gap-2">
          {ratingBars.map((bar) => (
            <div key={bar.stars} className="flex items-center gap-3 text-xs font-sans">
              <span className="w-3 text-text-secondary font-bold">{bar.stars}</span>
              <Star className="w-3.5 h-3.5 fill-golden-yellow text-golden-yellow shrink-0" />
              <div className="flex-1 h-2 rounded-full bg-border-subtle/60 overflow-hidden">
                <div
                  className="h-full rounded-full bg-golden-yellow transition-all duration-300"
                  style={{ width: `${bar.percent}%` }}
                />
              </div>
              <span className="w-4 text-left text-text-muted">{bar.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* قائمة التعليقات */}
      {isLoading ? (
        <p className="font-sans text-xs text-text-muted text-center py-4 m-0">
          جاري تحميل التقييمات...
        </p>
      ) : items.length === 0 ? (
        <p className="font-sans text-xs sm:text-sm text-text-muted text-center py-4 m-0">
          لا توجد تقييمات مكتوبة بعد. ستظهر هنا آراء الأعضاء بعد إتمام جلسات التبادل.
        </p>
      ) : (
        <div className="flex flex-col divide-y divide-border-subtle">
          {items.map((rev, idx) => {
            const reviewerName =
              rev.rater?.name || rev.reviewerName || "عضو في المنصة";
            const initial = reviewerName.trim().charAt(0) || "ع";
            const starsVal = Number(rev.stars || rev.rating || 5);
            const dateText = rev.createdAt
              ? new Date(rev.createdAt).toLocaleDateString("ar-EG")
              : "";

            return (
              <div
                key={rev.id || idx}
                className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary-blue text-white font-sans text-xs font-bold flex items-center justify-center shrink-0">
                    {initial}
                  </div>
                  <div>
                    <h3 className="font-sans text-xs sm:text-sm font-bold text-primary-blue m-0">
                      {reviewerName}
                    </h3>
                    <span className="block font-sans text-[11px] text-text-muted mt-0.5">
                      {rev.skillName ? `${rev.skillName} • ` : ""}
                      {dateText}
                    </span>
                    {rev.comment && (
                      <p className="font-sans text-xs sm:text-sm text-text-secondary m-0 mt-1.5">
                        {rev.comment}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-0.5 shrink-0">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`w-3.5 h-3.5 ${
                        n <= starsVal
                          ? "fill-golden-yellow text-golden-yellow"
                          : "text-border-subtle"
                      }`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
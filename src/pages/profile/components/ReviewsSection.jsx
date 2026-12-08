import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronDown } from "lucide-react";
import { useUserRatings } from "../../../hooks/ratings/useRatings";
import { resolveAvatarUrl } from "../../../api/user/profileApi";

const INITIAL_VISIBLE_COUNT = 3;

export default function ReviewsSection({ userId, ratingAverage = 0, ratingCount = 0 }) {
  const { data: ratingsData, isLoading } = useUserRatings(userId);
  const [isExpanded, setIsExpanded] = useState(false);

  const items = Array.isArray(ratingsData?.items) ? ratingsData.items : [];
  const totalReviews = ratingsData?.meta?.total ?? items.length ?? ratingCount;
  const rawAverage = ratingsData?.average ?? ratingAverage ?? 0;
  const displayAverage = Number(rawAverage) > 0 ? Number(rawAverage).toFixed(1) : "0.0";

  const ratingBars = [5, 4, 3, 2, 1].map((starNum) => {
    const count = items.filter((r) => Math.round(Number(r.stars || r.rating)) === starNum).length;
    const percent = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
    return { stars: starNum, count, percent };
  });

  const hasMoreReviews = items.length > INITIAL_VISIBLE_COUNT;
  const visibleItems = isExpanded ? items : items.slice(0, INITIAL_VISIBLE_COUNT);
  const remainingCount = items.length - INITIAL_VISIBLE_COUNT;

  return (
    <section
      dir="rtl"
      className="bg-surface-elevated border border-border-subtle rounded-[16px] p-6 flex flex-col gap-6"
    >
      <h2 className="font-heading text-lg font-bold text-primary-blue m-0">التقييمات</h2>

      <div className="flex flex-col sm:flex-row items-center gap-6 pb-4 border-b border-border-subtle">
        <div className="flex flex-col items-center justify-center sm:w-40 shrink-0 text-center">
          <div className="flex items-baseline gap-1">
            <span className="font-sans text-4xl font-extrabold text-primary-blue">{displayAverage}</span>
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

          <span className="font-sans text-xs text-text-muted">{totalReviews} تقييماً</span>
        </div>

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

      {isLoading ? (
        <p className="font-sans text-xs text-text-muted text-center py-4 m-0">جاري تحميل التقييمات...</p>
      ) : items.length === 0 ? (
        <p className="font-sans text-xs sm:text-sm text-text-muted text-center py-4 m-0">
          لا توجد تقييمات مكتوبة بعد. ستظهر هنا آراء الأعضاء بعد إتمام جلسات التبادل.
        </p>
      ) : (
        <div className="flex flex-col">
          <div className="flex flex-col divide-y divide-border-subtle">
            <AnimatePresence initial={false}>
              {visibleItems.map((rev, idx) => {
                const reviewerObj = rev.rater || rev.reviewer || rev.user || {};
                const reviewerName = reviewerObj?.name || rev.reviewerName || "عضو في المنصة";
                const rawAvatarUrl =
                  reviewerObj?.avatarUrl || reviewerObj?.avatar || rev.reviewerAvatar || rev.avatarUrl;
                const fullAvatarUrl = resolveAvatarUrl(rawAvatarUrl);

                const initial = reviewerName.trim().charAt(0) || "ع";
                const starsVal = Number(rev.stars || rev.rating || 5);
                const dateText = rev.createdAt ? new Date(rev.createdAt).toLocaleDateString("ar-EG") : "";

                return (
                  <motion.div
                    key={rev.id || idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative w-9 h-9 rounded-full overflow-hidden bg-primary-blue text-white font-sans text-xs font-bold flex items-center justify-center border border-border-subtle shrink-0">
                        <span>{initial}</span>
                        {fullAvatarUrl && (
                          <img
                            src={fullAvatarUrl}
                            alt={reviewerName}
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                        )}
                      </div>

                      <div>
                        <h3 className="font-sans text-xs sm:text-sm font-bold text-primary-blue m-0">{reviewerName}</h3>
                        <span className="block font-sans text-[11px] text-text-muted mt-0.5">
                          {rev.skillName ? `${rev.skillName} • ` : ""}
                          {dateText}
                        </span>
                        {rev.comment && (
                          <p className="font-sans text-xs sm:text-sm text-text-secondary m-0 mt-1.5">{rev.comment}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-0.5 shrink-0">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-3.5 h-3.5 ${
                            n <= starsVal ? "fill-golden-yellow text-golden-yellow" : "text-border-subtle"
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {hasMoreReviews && (
            <div className="pt-4 mt-4 border-t border-border-subtle flex justify-center">
              <motion.button
                type="button"
                whileHover={{ y: 1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsExpanded((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-surface border border-border-subtle hover:border-primary-blue/40 hover:bg-primary-blue/5 font-sans text-xs font-bold text-primary-blue transition-colors cursor-pointer"
              >
                <span>
                  {isExpanded ? "إخفاء التقييمات الإضافية" : `عرض جميع التقييمات والتعليقات (+${remainingCount})`}
                </span>
                <motion.span
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center justify-center"
                >
                  <ChevronDown className="w-4 h-4 text-primary-blue" />
                </motion.span>
              </motion.button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

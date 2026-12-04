import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ShieldCheck, Calendar, ArrowLeftRight, MapPin, Clock, Star } from "lucide-react";
import { api } from "../../api/axios";
import Button from "../../components/ui/Button";
import OfferedSkillsSection from "./components/OfferedSkillsSection";
import WantedSkillsSection from "./components/WantedSkillsSection";
import ReviewsSection from "./components/ReviewsSection";
import BadgesSidebarCard from "./components/BadgesSidebarCard";
import RequestSwapModal from "../../components/shared/RequestSwapModal";
import SendProfileRequestModal from "../../components/shared/SendProfileRequestModal";

export default function PublicProfilePage() {
  const { userId } = useParams();
  const [isSwapModalOpen, setIsSwapModalOpen] = useState(false);

  // جلب بيانات العضو العامة من GET /api/users/:id
  const { data: userProfile, isLoading } = useQuery({
    queryKey: ["public-user", userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data } = await api.get(`/users/${userId}`);
      return data?.data || data;
    },
  });

  // جلب تقييمات العضو من GET /api/ratings/user/:id
  const { data: ratingsData } = useQuery({
    queryKey: ["user-ratings", userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data } = await api.get(`/ratings/user/${userId}`);
      return data?.data || {};
    },
  });

  const userSkills = Array.isArray(userProfile?.skills) ? userProfile.skills : [];

  const offeredSkills = useMemo(
    () =>
      userSkills
        .filter((s) => s.kind === "OFFER")
        .map((s) => ({
          id: s.id,
          title: s.category?.name || s.name || "مهارة",
          description: s.description || "",
          isPrimary: Boolean(s.isPrimary),
        })),
    [userSkills]
  );

  const wantedSkills = useMemo(
    () =>
      userSkills
        .filter((s) => s.kind === "WANT")
        .map((s) => s.description || s.category?.name || "مهارة"),
    [userSkills]
  );

  const primaryBio = useMemo(() => {
    const primary = offeredSkills.find((s) => s.isPrimary) || offeredSkills[0];
    return userProfile?.bio || primary?.description || "عضو نشط في منصة مهارة لتبادل الخبرات.";
  }, [userProfile, offeredSkills]);

  const averageRatingValue = useMemo(() => {
    if (ratingsData?.average != null) return Number(ratingsData.average);
    const items = ratingsData?.items || ratingsData?.ratings || [];
    if (!Array.isArray(items) || items.length === 0) return Number(userProfile?.ratingAverage ?? 0);
    return items.reduce((sum, r) => sum + Number(r.stars || 0), 0) / items.length;
  }, [ratingsData, userProfile]);

  if (isLoading) {
    return (
      <main dir="rtl" className="py-16 bg-bg-neutral min-h-screen flex items-center justify-center">
        <p className="font-sans text-sm text-text-secondary">جاري تحميل ملف العضو...</p>
      </main>
    );
  }

  if (!userProfile) {
    return (
      <main dir="rtl" className="py-16 bg-bg-neutral min-h-screen flex items-center justify-center">
        <p className="font-sans text-sm text-text-muted">لم يتم العثور على هذا العضو.</p>
      </main>
    );
  }

  const displayName = userProfile.name || "عضو مهارة";
  const initialLetter = displayName.trim().charAt(0) || "ع";
  const formattedJoinDate = userProfile.createdAt
    ? new Date(userProfile.createdAt).toLocaleDateString("ar-EG", {
        month: "long",
        year: "numeric",
      })
    : "مارس 2026";

  const completedSwaps = userProfile.progress?.completedAsProvider ?? 0;
  const hoursProvided = userProfile.progress?.hoursEarned ?? 0;

  return (
    <main dir="rtl" className="bg-bg-neutral min-h-screen pb-14">
      <div className="skillink-container pt-6 flex flex-col gap-6">
        {/* مسار التنقل */}
        <nav aria-label="مسار الصفحة" className="font-sans text-xs text-text-muted">
          <Link to="/discover" className="hover:text-primary-blue">
            استكشاف المهارات
          </Link>
          <span className="mx-1.5">‹</span>
          <span className="font-bold text-primary-blue">الملف الشخصي</span>
        </nav>

        {/* البطاقة العلوية للعضو مع زر إرسال طلب تبادل */}
        <section className="bg-surface-elevated border border-border-subtle rounded-[16px] p-6 sm:p-8 shadow-2xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {userProfile.avatarUrl ? (
              <img
                src={userProfile.avatarUrl}
                alt={displayName}
                className="w-20 h-20 rounded-full object-cover border-2 border-golden-yellow shrink-0"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-golden-yellow text-primary-blue font-heading text-2xl font-bold flex items-center justify-center shrink-0">
                {initialLetter}
              </div>
            )}

            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-heading text-2xl font-bold text-primary-blue m-0">
                  {displayName}
                </h1>

                {userProfile.untilPremium && (
                  <span className="inline-flex items-center gap-1 bg-golden-yellow text-primary-blue px-2.5 py-0.5 rounded-full text-[11px] font-bold">
                    <Star className="w-3 h-3 fill-primary-blue" />
                    <span>عضو مميز</span>
                  </span>
                )}

                <span className="inline-flex items-center gap-1 bg-sky-100 text-primary-blue px-2.5 py-0.5 rounded-full text-[11px] font-bold">
                  <ShieldCheck className="w-3 h-3" />
                  <span>موثوق</span>
                </span>
              </div>

              <p className="font-sans text-sm text-text-secondary m-0 max-w-2xl leading-relaxed">
                {primaryBio}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-sans text-text-muted">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-primary-blue/70" />
                  انضم في {formattedJoinDate}
                </span>
                <span className="inline-flex items-center gap-1">
                  <ArrowLeftRight className="w-3.5 h-3.5 text-primary-blue/70" />
                  {completedSwaps} تبادلاً مكتملاً
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-primary-blue/70" />
                  {userProfile.location || "غير محدد"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-primary-blue/70" />
                  متاح {userProfile.hoursAvailable ?? 0} ساعات أسبوعياً
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-1.5 shrink-0 self-end md:self-center">
            <Button
              size="md"
              onClick={() => setIsSwapModalOpen(true)}
              className="!rounded-xl !bg-primary-blue !text-white hover:opacity-90 px-6"
            >
              إرسال طلب تبادل
            </Button>
            <span className="font-sans text-[10px] text-text-muted">
              تُحجز الساعات بعد قبول العرض
            </span>
          </div>
        </section>

        {/* الشبكة السفلية: المهارات والتقييمات يميناً + الشارات يساراً */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <OfferedSkillsSection skills={offeredSkills} isEditing={false} />
            <WantedSkillsSection wantedSkills={wantedSkills} isEditing={false} />
            <ReviewsSection
              userId={userProfile.id}
              ratingAverage={averageRatingValue}
              ratingCount={userProfile.ratingCount ?? 0}
            />
          </div>

          <div className="lg:col-span-4">
            <BadgesSidebarCard
              profile={userProfile}
              completedSwaps={completedSwaps}
              hoursProvided={hoursProvided}
              averageRating={averageRatingValue}
            />
          </div>
        </div>
      </div>

      {/* نافذة إرسال طلب التبادل + نافذة النجاح */}
    <SendProfileRequestModal
  isOpen={isSwapModalOpen}
  onClose={() => setIsSwapModalOpen(false)}
  partnerName={displayName}
  offeredSkills={offeredSkills}
/>
    </main>
  );
}
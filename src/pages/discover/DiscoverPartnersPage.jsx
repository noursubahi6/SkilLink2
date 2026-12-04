import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import Button from "../../components/ui/Button";
import MutualMatchCard from "../../components/shared/MutualMatchCard";
import FeaturedMemberCard from "../../components/shared/FeaturedMemberCard";
import TopRatedMemberRow from "../../components/shared/TopRatedMemberRow";
import { getCategoriesWithSkills } from "../../api/skills/getCategories";
import {
  useMutualMatches,
  useCategoryPartners,
} from "../../hooks/matching/useDiscoverPartners";

export default function DiscoverPartnersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState(null); // null = الكل

  // 1. جلب التصنيفات الحقيقية لشريط الفلاتر
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategoriesWithSkills,
  });

  // 2. جلب التطابقات المقترحة (عندما يكون الفلتر "الكل")
  const {
    data: mutualData,
    isLoading: isMutualLoading,
  } = useMutualMatches({ page: 1, limit: 20 });

  // 3. جلب نتائج البحث بالتصنيف المحدد من GET /api/matching/search
  const {
    data: categorySearchData,
    isLoading: isCategoryLoading,
  } = useCategoryPartners({
    categoryId: selectedCategoryId,
    page: 1,
    limit: 20,
  });

  // اختيار القائمة النشطة حسب الفلتر المختار + تطبيق البحث النصي الفوري
  const activeMembers = useMemo(() => {
    const baseList = selectedCategoryId
      ? categorySearchData?.items || []
      : mutualData?.items || [];

    if (!searchQuery.trim()) return baseList;
    const q = searchQuery.trim().toLowerCase();

    return baseList.filter((item) => {
      const user = item.user || item;
      const name = (user.name || "").toLowerCase();
      const offer = (
        item.offeredSkill?.description ||
        item.offeredSkill?.category?.name ||
        ""
      ).toLowerCase();
      const want = (
        item.wantedSkill?.description ||
        item.wantedSkill?.category?.name ||
        ""
      ).toLowerCase();
      return name.includes(q) || offer.includes(q) || want.includes(q);
    });
  }, [selectedCategoryId, categorySearchData, mutualData, searchQuery]);

  // تقسيم القائمة الحقيقية إلى: التطابقات المتبادلة، الأعضاء المميزين، والأعلى تقييماً
  const featuredMembers = useMemo(() => {
    return activeMembers.filter((m) => {
      const u = m.user || m;
      return Boolean(u.untilPremium);
    });
  }, [activeMembers]);

  const topRatedMembers = useMemo(() => {
    return [...activeMembers].sort((a, b) => {
      const rA = Number((a.user || a).ratingAverage ?? 0);
      const rB = Number((b.user || b).ratingAverage ?? 0);
      return rB - rA;
    });
  }, [activeMembers]);

  const isLoading = selectedCategoryId ? isCategoryLoading : isMutualLoading;

  return (
    <main dir="rtl" className="min-h-screen bg-bg-neutral py-8 sm:py-10">
      <div className="skillink-container flex flex-col gap-10">
        {/* 1. ترويسة الصفحة + شريط البحث والفلاتر */}
        <section className="flex flex-col items-center text-center gap-5">
          <div>
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-primary-blue m-0">
              اكتشف شريك <span className="text-golden-yellow">تبادلك</span>
            </h1>
            <p className="font-sans text-xs sm:text-sm text-text-secondary m-0 mt-2">
              أعضاء يقدمون ما تريد تعلمه، ويحتاجون ما تتقنه
            </p>
          </div>

          {/* مربع البحث */}
          <div className="w-full max-w-2xl flex items-center gap-2 bg-surface-elevated border border-border-subtle rounded-2xl p-1.5 shadow-2xs">
            <div className="relative flex-1 flex items-center">
              <Search className="w-4 h-4 text-text-muted mr-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث باسم المهارة، الوضع، أو اسم العضو..."
                className="w-full h-10 px-3 bg-transparent font-sans text-xs sm:text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
              />
            </div>

            <Button
              size="sm"
              className="!rounded-xl !bg-primary-blue !text-white px-5"
            >
              بحث
            </Button>
          </div>

          {/* كبسولات التصنيفات الحقيقية */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-sans text-xs text-text-muted ml-1">
              التصنيفات:
            </span>

            <button
              type="button"
              onClick={() => setSelectedCategoryId(null)}
              className={`px-4 py-1.5 rounded-full font-sans text-xs font-bold transition-colors cursor-pointer ${
                selectedCategoryId === null
                  ? "bg-primary-blue text-white"
                  : "bg-surface-elevated border border-border-subtle text-text-secondary hover:border-primary-blue/40"
              }`}
            >
              الكل
            </button>

            {categories.map((cat) => {
              const isSelected = selectedCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`px-4 py-1.5 rounded-full font-sans text-xs font-bold transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-primary-blue text-white"
                      : "bg-surface-elevated border border-border-subtle text-text-secondary hover:border-primary-blue/40"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. القسم الأول: التطابقات المتبادلة (يتحدث تلقائياً عند تغيير التصنيف أو البحث) */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-golden-yellow/25 text-amber-900 font-sans text-[10px] font-bold mb-1">
                أولوية لك
              </span>
              <h2 className="font-heading text-xl font-bold text-primary-blue m-0">
                التطابقات المتبادلة
              </h2>
              <p className="font-sans text-xs text-text-secondary m-0 mt-0.5">
                أشخاص تتوافق مهاراتهم مع احتياجاتك مباشرة
              </p>
            </div>
          </div>

          {isLoading ? (
            <p className="font-sans text-xs text-text-muted text-center py-8 bg-surface-elevated rounded-2xl border border-border-subtle m-0">
              جاري البحث عن التطابقات المتبادلة...
            </p>
          ) : activeMembers.length === 0 ? (
            <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-8 text-center">
              <p className="font-sans text-xs sm:text-sm text-text-muted m-0">
                لا توجد تطابقات متاحة حالياً ضمن هذا الخيار. جرّب اختيار تصنيف آخر أو إضافة مهارات جديدة لملفك الشخصي.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3.5">
              {activeMembers.map((member, idx) => (
                <MutualMatchCard
                  key={(member.user || member).id || idx}
                  member={member}
                />
              ))}
            </div>
          )}
        </section>

        {/* 3. القسم الثاني: الأعضاء المميزون (باستدعاء الكرت المشترك FeaturedMemberCard) */}
        <section className="flex flex-col gap-4">
          <div>
            <h2 className="font-heading text-xl font-bold text-primary-blue m-0">
              الأعضاء المميزون
            </h2>
            <p className="font-sans text-xs text-text-secondary m-0 mt-0.5">
              أعضاء موثوقون وأصحاب باقات مميزة في المجتمع
            </p>
          </div>

          {featuredMembers.length === 0 ? (
            <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-6 text-center">
              <p className="font-sans text-xs text-text-muted m-0">
                لا يوجد أعضاء مميزون ضمن نتائج البحث الحالية.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {featuredMembers.map((member, idx) => (
                <FeaturedMemberCard
                  key={(member.user || member).id || idx}
                  member={member}
                />
              ))}
            </div>
          )}
        </section>

        {/* 4. القسم الثالث: الأعضاء الأعلى تقييماً (باستدعاء الكرت المشترك TopRatedMemberRow) */}
        <section className="flex flex-col gap-4">
          <div>
            <h2 className="font-heading text-xl font-bold text-primary-blue m-0">
              الأعضاء الأعلى تقييماً
            </h2>
            <p className="font-sans text-xs text-text-secondary m-0 mt-0.5">
              أكثر الأعضاء كسباً للتقييمات في تبادلاتهم
            </p>
          </div>

          {topRatedMembers.length === 0 ? (
            <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-6 text-center">
              <p className="font-sans text-xs text-text-muted m-0">
                لا توجد تقييمات مسجلة للأعضاء في هذه القائمة بعد.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {topRatedMembers.map((member, idx) => (
                <TopRatedMemberRow
                  key={(member.user || member).id || idx}
                  member={member}
                  rank={idx + 1}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
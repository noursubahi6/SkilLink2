import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import Button from "../../components/ui/Button";
import MutualMatchCard from "../../components/shared/MutualMatchCard";
import FeaturedMemberCard from "../../components/shared/FeaturedMemberCard";
import TopRatedMemberRow from "../../components/shared/TopRatedMemberRow";
import { getCategoriesWithSkills } from "../../api/skills/getCategories";
import { useMutualMatches, useCategoryPartners } from "../../hooks/matching/useDiscoverPartners";

export default function DiscoverPartnersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategoriesWithSkills,
  });

  const { data: mutualData, isLoading: isMutualLoading } = useMutualMatches({ page: 1, limit: 20 });

  const { data: categorySearchData, isLoading: isCategoryLoading } = useCategoryPartners({
    categoryId: selectedCategoryId,
    page: 1,
    limit: 20,
  });

  const activeMembers = useMemo(() => {
    const rawList = selectedCategoryId ? categorySearchData?.items || [] : mutualData?.items || [];

    const baseList = Array.isArray(rawList) ? rawList.filter(Boolean) : [];

    if (!searchQuery.trim()) return baseList;
    const q = searchQuery.trim().toLowerCase();

    return baseList.filter((item) => {
      const user = item.user || item;
      const name = (user.name || "").toLowerCase();
      const offer = (item.offeredSkill?.description || item.offeredSkill?.category?.name || "").toLowerCase();
      const want = (item.wantedSkill?.description || item.wantedSkill?.category?.name || "").toLowerCase();
      return name.includes(q) || offer.includes(q) || want.includes(q);
    });
  }, [selectedCategoryId, categorySearchData, mutualData, searchQuery]);

  const featuredMembers = useMemo(() => {
    return activeMembers.filter((m) => {
      const u = m.user || m;
      return Boolean(u.untilPremium || u.isPremium);
    });
  }, [activeMembers]);

  const topRatedMembers = useMemo(() => {
    return activeMembers
      .filter((m) => {
        const rating = Number((m.user || m).ratingAverage ?? 0);
        return rating >= 4 && rating <= 5;
      })
      .sort((a, b) => {
        const rA = Number((a.user || a).ratingAverage ?? 0);
        const rB = Number((b.user || b).ratingAverage ?? 0);
        return rB - rA;
      });
  }, [activeMembers]);

  const isLoading = selectedCategoryId ? isCategoryLoading : isMutualLoading;

  return (
    <main dir="rtl" className="min-h-screen bg-bg-neutral">
      <section className="w-full bg-[#EFF5FC]! dark:bg-surface py-[56px] border-b border-border-subtle/50">
        <div className="skillink-container flex flex-col items-center text-center gap-[12px]">
          <div className="flex flex-col items-center gap-[8px]">
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-primary-blue m-0">
              اكتشف شريك <span className="text-golden-yellow">تبادلك</span>
            </h1>
            <p className="font-sans text-xs sm:text-sm text-text-secondary m-0">
              أعضاء يقدمون ما تريد تعلمه، ويحتاجون ما تتقنه
            </p>
          </div>

          <div className="w-full max-w-3xl h-[66px] flex items-center gap-2 bg-surface-elevated border border-border-subtle rounded-2xl px-3 shadow-2xs my-[12px]">
            <div className="relative flex-1 flex items-center">
              <Search className="w-4 h-4 text-text-muted mr-2 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث باسم المهارة أو اسم العضو..."
                className="w-full h-11 px-3 bg-transparent font-sans text-xs sm:text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
              />
            </div>

            <select
              value={selectedCategoryId ?? ""}
              onChange={(e) => setSelectedCategoryId(e.target.value ? Number(e.target.value) : null)}
              aria-label="التصنيف"
              className="hidden sm:block h-10 px-3 border-r border-border-subtle bg-transparent font-sans text-xs font-semibold text-text-secondary focus:outline-none cursor-pointer"
            >
              <option value="">كل التصنيفات</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>

            <Button size="sm" className="!rounded-xl !bg-primary-blue !text-white px-6 h-11">
              بحث
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-sans text-xs text-text-muted ml-1">التصنيفات:</span>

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
        </div>
      </section>

      <section className="py-[56px]">
        <div className="skillink-container flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-golden-yellow/25 text-amber-900 font-sans text-[10px] font-bold mb-1.5">
                أولوية لك
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-primary-blue m-0">التطابقات المتبادلة</h2>
              <p className="font-sans text-xs text-text-secondary m-0 mt-1">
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
                <MutualMatchCard key={(member?.user || member)?.id || idx} member={member} index={idx} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-[56px] bg-surface/75 border-y border-border-subtle/50">
        <div className="skillink-container flex flex-col gap-6">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-primary-blue m-0">الأعضاء المميزون</h2>
              <p className="font-sans text-xs text-text-secondary m-0 mt-1">
                أعضاء موثوقون وأصحاب باقات مميزة في المجتمع
              </p>
            </div>
          </div>

          {featuredMembers.length === 0 ? (
            <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-6 text-center">
              <p className="font-sans text-xs text-text-muted m-0">لا يوجد أعضاء مميزون ضمن نتائج البحث الحالية.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
              {featuredMembers.map((member, idx) => (
                <FeaturedMemberCard key={(member?.user || member)?.id || idx} member={member} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-[56px]">
        <div className="skillink-container flex flex-col gap-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-primary-blue m-0">
                الأعضاء الأعلى تقييماً
              </h2>
              <p className="font-sans text-xs text-text-secondary m-0 mt-1">
                أكثر الأعضاء ثقة بحسب تقييمات من تبادلوا معهم.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedCategoryId(null)}
              className="inline-flex items-center gap-1 font-sans text-xs font-bold text-primary-blue hover:opacity-80 cursor-pointer shrink-0 bg-transparent border-0"
            >
              <span>عرض الكل</span>
              <span>‹</span>
            </button>
          </div>

          {topRatedMembers.length === 0 ? (
            <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-6 text-center">
              <p className="font-sans text-xs text-text-muted m-0">
                لا توجد تقييمات مسجلة للأعضاء بين 4 و 5 في هذه القائمة بعد.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {topRatedMembers.map((member, idx) => (
                <TopRatedMemberRow key={(member?.user || member)?.id || idx} member={member} rank={idx + 1} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

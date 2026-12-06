import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Check } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import Button from "../../components/ui/Button";
import BrandLoader from "../../components/ui/BrandLoader";
import MutualMatchCard from "../../components/shared/MutualMatchCard";
import FeaturedMemberCard from "../../components/shared/FeaturedMemberCard";
import TopRatedMemberRow from "../../components/shared/TopRatedMemberRow";
import RequestSwapModal from "../../components/shared/RequestSwapModal";
import { getCategoriesWithSkills } from "../../api/skills/getCategories";
import { useMutualMatches, useCategoryPartners } from "../../hooks/matching/useDiscoverPartners";

export default function DiscoverPartnersPage({ onRequestSwap }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  const [showAllMutual, setShowAllMutual] = useState(false);
  const [showAllFeatured, setShowAllFeatured] = useState(false);
  const [showAllTopRated, setShowAllTopRated] = useState(false);

  const [selectedPartnerMember, setSelectedPartnerMember] = useState(null);

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategoriesWithSkills,
  });

  const { data: mutualData, isLoading: isMutualLoading } = useMutualMatches({
    page: 1,
    limit: 20,
  });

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

  const isFiltering = Boolean(searchQuery.trim() || selectedCategoryId);
  const visibleMutual = isFiltering || showAllMutual ? activeMembers : activeMembers.slice(0, 3);
  const visibleFeatured = isFiltering || showAllFeatured ? featuredMembers : featuredMembers.slice(0, 3);
  const visibleTopRated = isFiltering || showAllTopRated ? topRatedMembers : topRatedMembers.slice(0, 4);

  const isLoading = selectedCategoryId ? isCategoryLoading : isMutualLoading;

  const handleOpenSwapModal = (memberItem) => {
    if (typeof onRequestSwap === "function") {
      onRequestSwap(memberItem);
      return;
    }
    setSelectedPartnerMember(memberItem);
  };

  return (
    <main dir="rtl" className="min-h-screen bg-surface-elevated transition-colors duration-200">
      <section className="w-full bg-[#f0f7fdcf]! dark:bg-surface py-10 sm:py-[56px] border-b border-border-subtle/50">
        <div className="skillink-container flex flex-col items-center text-center gap-3">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-2"
          >
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-primary-blue m-0">
              اكتشف شريك <span className="text-golden-yellow">تبادلك</span>
            </h1>
            <p className="font-sans text-xs sm:text-sm text-text-secondary m-0">
              أعضاء يقدمون ما تريد تعلمه، ويحتاجون ما تتقنه
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-3xl min-h-[56px] sm:h-[66px] flex items-center gap-2 bg-surface-elevated border border-border-subtle rounded-2xl px-2.5 sm:px-3 py-1.5 sm:py-0 shadow-2xs my-2 sm:my-3"
          >
            <div className="relative flex-1 flex items-center min-w-0">
              <Search className="w-4 h-4 text-text-muted mr-1.5 sm:mr-2 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث باسم المهارة أو العضو..."
                className="w-full h-10 sm:h-11 px-2 sm:px-3 bg-transparent font-sans text-xs sm:text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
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

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }} className="shrink-0">
              <Button size="sm" className="!rounded-xl !bg-primary-blue !text-white px-4 sm:px-6 h-10 sm:h-11">
                بحث
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
          >
            <span className="font-sans text-xs text-text-muted ml-1">التصنيفات:</span>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedCategoryId(null)}
              className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full font-sans text-xs font-bold transition-colors cursor-pointer ${
                selectedCategoryId === null
                  ? "bg-primary-blue text-white"
                  : "bg-surface-elevated border border-border-subtle text-text-secondary hover:border-primary-blue/40"
              }`}
            >
              <span>الكل</span>
              {selectedCategoryId === null && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
            </motion.button>

            {categories.map((cat) => {
              const isSelected = selectedCategoryId === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full font-sans text-xs font-bold transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-primary-blue text-white"
                      : "bg-surface-elevated border border-border-subtle text-text-secondary hover:border-primary-blue/40"
                  }`}
                >
                  <span>{cat.name}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-10 sm:py-[56px]">
        <div className="skillink-container flex flex-col gap-5 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-end justify-between gap-4"
          >
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-golden-yellow/25 text-amber-900 dark:text-golden-yellow font-sans text-[11px] font-bold mb-1.5">
                أولوية أعلى
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-primary-blue m-0">التطابقات المتبادلة</h2>
              <p className="font-sans text-xs text-text-secondary m-0 mt-1">
                أشخاص تتوافق مهاراتهم مع احتياجاتك مباشرة
              </p>
            </div>

            {activeMembers.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAllMutual((prev) => !prev)}
                className="group inline-flex items-center gap-1 font-sans text-xs font-bold text-primary-blue hover:opacity-80 cursor-pointer shrink-0 bg-transparent border-0"
              >
                <span>{showAllMutual ? "عرض أقل" : "عرض الكل"}</span>
                <span className="transition-transform duration-200 group-hover:-translate-x-1">‹</span>
              </button>
            )}
          </motion.div>

          {isLoading ? (
            <BrandLoader text="جاري البحث عن التطابقات المتبادلة..." />
          ) : visibleMutual.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface-elevated border border-border-subtle rounded-2xl p-8 text-center"
            >
              <p className="font-sans text-xs sm:text-sm text-text-muted m-0">
                لا توجد تطابقات متاحة حالياً ضمن هذا الخيار. جرّب اختيار تصنيف آخر أو إضافة مهارات جديدة لملفك الشخصي.
              </p>
            </motion.div>
          ) : (
            <div className="flex flex-col gap-3.5">
              {visibleMutual.map((member, idx) => (
                <motion.div
                  key={(member?.user || member)?.id || idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(idx * 0.1, 0.35),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                >
                  <MutualMatchCard member={member} index={idx} onRequestSwap={handleOpenSwapModal} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-10 sm:py-[56px] bg-[#FAF7EE] dark:bg-surface border-y border-border-subtle/50">
        <div className="skillink-container flex flex-col gap-5 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-end justify-between gap-4"
          >
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-primary-blue m-0">الأعضاء المميزون</h2>
              <p className="font-sans text-xs text-text-secondary m-0 mt-1">
                أعضاء موثوقون وأصحاب باقات مميزة في المجتمع
              </p>
            </div>

            {featuredMembers.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAllFeatured((prev) => !prev)}
                className="group inline-flex items-center gap-1 font-sans text-xs font-bold text-primary-blue hover:opacity-80 cursor-pointer shrink-0 bg-transparent border-0"
              >
                <span>{showAllFeatured ? "عرض أقل" : "عرض الكل"}</span>
                <span className="transition-transform duration-200 group-hover:-translate-x-1">‹</span>
              </button>
            )}
          </motion.div>

          {visibleFeatured.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface-elevated border border-border-subtle rounded-2xl p-6 text-center"
            >
              <p className="font-sans text-xs text-text-muted m-0">لا يوجد أعضاء مميزون ضمن نتائج البحث الحالية.</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {visibleFeatured.map((member, idx) => (
                <motion.div
                  key={(member?.user || member)?.id || idx}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: Math.min(idx * 0.12, 0.36),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6 }}
                >
                  <FeaturedMemberCard member={member} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-10 sm:py-[56px]">
        <div className="skillink-container flex flex-col gap-5 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-end justify-between gap-4"
          >
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-primary-blue m-0">
                الأعضاء الأعلى تقييماً
              </h2>
              <p className="font-sans text-xs text-text-secondary m-0 mt-1">
                أكثر الأعضاء ثقة بحسب تقييمات من تبادلوا معهم.
              </p>
            </div>

            {topRatedMembers.length > 4 && (
              <button
                type="button"
                onClick={() => setShowAllTopRated((prev) => !prev)}
                className="group inline-flex items-center gap-1 font-sans text-xs font-bold text-primary-blue hover:opacity-80 cursor-pointer shrink-0 bg-transparent border-0"
              >
                <span>{showAllTopRated ? "عرض أقل" : "عرض الكل"}</span>
                <span className="transition-transform duration-200 group-hover:-translate-x-1">‹</span>
              </button>
            )}
          </motion.div>

          {visibleTopRated.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface-elevated border border-border-subtle rounded-2xl p-6 text-center"
            >
              <p className="font-sans text-xs text-text-muted m-0">
                لا توجد تقييمات مسجلة للأعضاء بين 4 و 5 في هذه القائمة بعد.
              </p>
            </motion.div>
          ) : (
            <div className="flex flex-col gap-3">
              {visibleTopRated.map((member, idx) => (
                <motion.div
                  key={(member?.user || member)?.id || idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(idx * 0.09, 0.36),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -3 }}
                >
                  <TopRatedMemberRow member={member} rank={idx + 1} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <RequestSwapModal
        isOpen={Boolean(selectedPartnerMember)}
        onClose={() => setSelectedPartnerMember(null)}
        partnerMember={selectedPartnerMember}
      />
    </main>
  );
}

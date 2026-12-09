import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Check, ChevronRight, ChevronLeft } from "lucide-react";
import SkillSelectionCard from "./SkillSelectionCard";
import CategoryFilterCard from "./CategoryFilterCard";
import SelectedSkillsSummaryCard from "./SelectedSkillsSummaryCard";
import { MOCK_CATEGORIES, MOCK_SKILLS } from "../../../data/mockSkillsData";

const DEFAULT_VISIBLE_COUNT = 9;

export default function StepTwoWantedSkills({
  categories = [],
  wantedSkills,
  onToggleWantedSkill,
  onPrevStep,
  onFinish,
  isSaving,
}) {
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllSkills, setShowAllSkills] = useState(false);

  const normalizedSkills = useMemo(() => {
    const hasBackendSkills =
      Array.isArray(categories) && categories.length > 0 && categories.some((c) => c.skills?.length > 0);
    if (!hasBackendSkills) return MOCK_SKILLS;

    const list = [];
    categories.forEach((cat) => {
      (cat.skills || []).forEach((s, idx) => {
        const title = typeof s === "string" ? s : s.title || s.name;
        const mockMatch = MOCK_SKILLS.find((m) => m.title === title);
        list.push({
          id: typeof s === "object" && s.id ? s.id : `${cat.id}-${idx}`,
          title,
          categoryId: cat.id,
          categoryName: cat.name,
          imageUrl: (typeof s === "object" && (s.imageUrl || s.image || s.thumbnail)) || mockMatch?.imageUrl || null,
        });
      });
    });
    return list;
  }, [categories]);

  const normalizedCategories = useMemo(() => {
    const hasBackendCats = Array.isArray(categories) && categories.length > 0;
    if (!hasBackendCats) return MOCK_CATEGORIES;

    return categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      count: Array.isArray(cat.skills) ? cat.skills.length : cat.count || 0,
    }));
  }, [categories]);

  const filteredSkills = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return normalizedSkills.filter((skill) => {
      const matchesCategory = selectedCategoryId === null || skill.categoryId === selectedCategoryId;
      const matchesSearch =
        !query || skill.title.toLowerCase().includes(query) || skill.categoryName.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [normalizedSkills, selectedCategoryId, searchQuery]);

  const displayedSkills = useMemo(() => {
    if (showAllSkills || searchQuery.trim()) {
      return filteredSkills;
    }
    return filteredSkills.slice(0, DEFAULT_VISIBLE_COUNT);
  }, [filteredSkills, showAllSkills, searchQuery]);

  const hasMoreSkills = !searchQuery.trim() && filteredSkills.length > DEFAULT_VISIBLE_COUNT;

  const handleSelectCategory = (catId) => {
    setSelectedCategoryId(catId);
    setShowAllSkills(false);
  };

  const formattedSelectedSkills = useMemo(
    () =>
      wantedSkills.map((item) => ({
        id: item.skillName,
        title: item.skillName,
        categoryId: item.categoryId,
        categoryName: item.categoryName,
      })),
    [wantedSkills],
  );

  const handleCardToggle = (skill) => {
    onToggleWantedSkill({
      categoryId: skill.categoryId,
      categoryName: skill.categoryName,
      skillName: skill.title,
    });
  };

  const handleRemoveFromSummary = (skillTitle) => {
    const found = wantedSkills.find((s) => s.skillName === skillTitle);
    if (found) {
      onToggleWantedSkill(found);
    }
  };

  const canFinish = !isSaving && wantedSkills.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-2xl mx-auto flex flex-col gap-3"
      >
        <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary-blue leading-tight m-0">
          المهارات التي <span className="text-golden-yellow">أريد تعلمها</span>
        </h1>
        <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed m-0">
          اكتشف المهارات التي ترغب بتعلمها، واختر المجالات التي تريد تطوير قدراتك فيها من خلال تبادل المهارات مع
          الآخرين.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_270px] gap-6 items-start">
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <motion.h2
              key={selectedCategoryId ?? "all-wanted-title"}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="font-sans text-base font-bold text-primary-blue m-0"
            >
              {selectedCategoryId === null ? "مهارات مقترحة لك" : "المهارات المتاحة"}
            </motion.h2>

            {hasMoreSkills && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setShowAllSkills((prev) => !prev)}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-border-subtle bg-surface-elevated font-sans text-xs font-bold text-text-secondary hover:border-primary-blue hover:text-primary-blue transition-colors cursor-pointer"
              >
                <span>{showAllSkills ? "عرض أقل" : `عرض الكل (${filteredSkills.length})`}</span>
                <ChevronLeft
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${showAllSkills ? "-rotate-90" : ""}`}
                />
              </motion.button>
            )}
          </div>

          <div className="relative w-full">
            <Search className="w-4 h-4 text-text-muted absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن مهارة تريد تعلمها..."
              className="w-full h-11 pr-11 pl-4 rounded-xl bg-surface-elevated border border-border-subtle font-sans text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary-blue transition-all duration-200 focus:shadow-2xs"
            />
          </div>

          <AnimatePresence mode="wait">
            {displayedSkills.length === 0 ? (
              <motion.div
                key="empty-wanted-skills"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-border-subtle bg-surface-elevated p-10 text-center"
              >
                <p className="font-sans text-sm text-text-muted m-0">لا توجد مهارات مطابقة لبحثك حالياً.</p>
              </motion.div>
            ) : (
              <motion.div
                key={`${selectedCategoryId ?? "all"}-${showAllSkills}`}
                layout
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
              >
                {displayedSkills.map((skill, idx) => {
                  const isSelected = wantedSkills.some((s) => s.skillName === skill.title);
                  return (
                    <SkillSelectionCard
                      key={skill.id}
                      skill={skill}
                      isSelected={isSelected}
                      onToggle={handleCardToggle}
                      index={idx}
                      showActionIcon={true}
                    />
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <aside className="flex flex-col gap-5">
          <CategoryFilterCard
            categories={normalizedCategories}
            totalCount={normalizedSkills.length}
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={handleSelectCategory}
          />

          <SelectedSkillsSummaryCard
            title="مهاراتي المختارة"
            emptyText="لم تختر أي مهارة للتعلم بعد."
            selectedSkills={formattedSelectedSkills}
            onRemoveSkill={handleRemoveFromSummary}
            showDescription={false}
          />
        </aside>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <motion.button
            type="button"
            disabled={!canFinish}
            whileHover={canFinish ? { scale: 1.03, y: -2 } : {}}
            whileTap={canFinish ? { scale: 0.97 } : {}}
            onClick={onFinish}
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-primary-blue text-surface-elevated font-sans text-xs sm:text-sm font-bold transition-all duration-200 hover:opacity-90 disabled:opacity-45 disabled:pointer-events-none cursor-pointer shadow-xs"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span>{isSaving ? "جاري الحفظ..." : "إنهاء وبدء التبادل"}</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onPrevStep}
            className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-xl bg-surface-elevated text-text-secondary border border-border-subtle font-sans text-xs sm:text-sm font-bold hover:border-primary-blue hover:text-primary-blue transition-colors cursor-pointer"
          >
            <span>رجوع</span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </motion.button>
        </div>

        <span className="font-sans text-xs font-bold text-golden-yellow">الخطوة 2 من 2</span>
      </motion.div>
    </motion.div>
  );
}

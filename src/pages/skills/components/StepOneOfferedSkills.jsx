import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Clock, Gift, ChevronLeft } from "lucide-react";
import SkillSelectionCard from "./SkillSelectionCard";
import CategoryFilterCard from "./CategoryFilterCard";
import SelectedSkillsSummaryCard from "./SelectedSkillsSummaryCard";
import { MOCK_CATEGORIES, MOCK_SKILLS } from "../../../data/mockSkillsData";

const DEFAULT_VISIBLE_COUNT = 9;

export default function StepOneOfferedSkills({
  categories = [],
  searchQuery,
  setSearchQuery,
  offeredSkills,
  onToggleSkill,
  primarySkill,
  onSelectPrimary,
  primaryDescription,
  setPrimaryDescription,
  onNextStep,
}) {
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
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
      offeredSkills.map((item) => ({
        id: item.skillName,
        title: item.skillName,
        categoryId: item.categoryId,
        categoryName: item.categoryName,
      })),
    [offeredSkills],
  );

  const handleCardToggle = (skill) => {
    onToggleSkill({
      categoryId: skill.categoryId,
      categoryName: skill.categoryName,
      skillName: skill.title,
    });
  };

  const handleRemoveFromSummary = (skillTitle) => {
    const found = offeredSkills.find((s) => s.skillName === skillTitle);
    if (found) {
      onToggleSkill(found);
    }
  };

  const hasPrimarySkill = Boolean(primarySkill) && offeredSkills.some((s) => s.skillName === primarySkill);
  const hasDescription = Boolean(primaryDescription?.trim());
  const canProceed = hasPrimarySkill && hasDescription;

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
          ما الذي <span className="text-golden-yellow">تتقنه</span> وتحب أن تشاركه؟
        </h1>
        <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed m-0">
          اختر المهارات التي تقدمها للآخرين. تحتاج إلى مهارة أساسية واحدة على الأقل مع وصف قصير، وتستطيع تعديل الباقي
          لاحقاً.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -3 }}
        className="w-full min-h-[152px] rounded-2xl bg-primary-blue text-surface-elevated py-9 px-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm"
      >
        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-right">
          <motion.div
            animate={{ rotate: [0, 12, -12, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-[58px] h-[58px] rounded-2xl bg-golden-yellow text-ink-black flex items-center justify-center shrink-0"
          >
            <Clock className="w-7 h-7 stroke-[2.2]" />
          </motion.div>

          <div className="flex flex-col items-center sm:items-start gap-2">
            <span className="px-3.5 py-1 rounded-full bg-golden-yellow text-ink-black font-sans text-xs font-extrabold leading-none">
              هدية ترحيبية
            </span>
            <p className="font-sans text-xs sm:text-sm text-surface-elevated/95 font-medium m-0">
              أضاف الساعتان إلى رصيدك فور إكمال ملفك، لتبدأ تبادل المهارات مباشرة.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="min-w-[85px] min-h-[60px] flex flex-col items-center justify-center gap-1">
            <span
              dir="ltr"
              className="font-heading text-3xl sm:text-[34px] font-extrabold text-golden-yellow leading-none"
            >
              02:00
            </span>
            <span className="font-sans text-xs font-bold text-surface-elevated/90 leading-none">ساعتان مجاناً</span>
          </div>

          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-14 h-14 rounded-2xl bg-surface-elevated/10 flex items-center justify-center text-golden-yellow shrink-0"
          >
            <Gift className="w-8 h-8" />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full"
      >
        <Search className="w-4 h-4 text-text-muted absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ابحث عن مهارة بالاسم..."
          className="w-full h-11 pr-11 pl-4 rounded-xl bg-surface-elevated border border-border-subtle font-sans text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary-blue transition-all duration-200 focus:shadow-2xs"
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_270px] gap-6 items-start">
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <motion.h2
              key={selectedCategoryId ?? "all-title"}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="font-sans text-base font-bold text-primary-blue m-0"
            >
              {selectedCategoryId === null ? "المهارات المقترحة" : "المهارات المتاحة"}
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

          <AnimatePresence mode="wait">
            {displayedSkills.length === 0 ? (
              <motion.div
                key="empty-skills"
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
                  const isSelected = offeredSkills.some((s) => s.skillName === skill.title);
                  return (
                    <SkillSelectionCard
                      key={skill.id}
                      skill={skill}
                      isSelected={isSelected}
                      onToggle={handleCardToggle}
                      index={idx}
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
            selectedSkills={formattedSelectedSkills}
            primarySkillId={primarySkill}
            onSetPrimary={onSelectPrimary}
            onRemoveSkill={handleRemoveFromSummary}
            primaryDescription={primaryDescription}
            onDescriptionChange={setPrimaryDescription}
            showDescription={true}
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
            disabled={!canProceed}
            whileHover={canProceed ? { scale: 1.03, y: -2 } : {}}
            whileTap={canProceed ? { scale: 0.97 } : {}}
            onClick={onNextStep}
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl border-2 border-primary-blue bg-surface-elevated text-primary-blue font-sans text-xs sm:text-sm font-bold transition-colors duration-200 hover:!bg-primary-blue hover:!text-surface-elevated disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
          >
            <span>التالي: مهارات أريد تعلمها</span>
            <ChevronLeft className="w-4 h-4 shrink-0" />
          </motion.button>

          {!canProceed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-sans text-xs text-text-muted"
            >
              {!hasPrimarySkill ? "اختر مهارة أساسية للمتابعة" : "اكتب وصفاً قصيراً للمهارة الأساسية للمتابعة"}
            </motion.span>
          )}
        </div>

        <span className="font-sans text-xs font-bold text-golden-yellow">الخطوة 1 من 2</span>
      </motion.div>
    </motion.div>
  );
}

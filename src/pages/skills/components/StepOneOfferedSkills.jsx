import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Search, Clock, Check, ChevronLeft, ArrowUpLeft } from "lucide-react";
import Button from "../../../components/ui/Button";
import { useMyProfile } from "../../../hooks/user/useProfile";
import { formatHoursDisplay } from "../../../api/hoursBank/hoursHelpers";
import { useMyHours } from "../../../hooks/hoursBank/useHoursBank";

export default function StepOneOfferedSkills({
  categories,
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
  const navigate = useNavigate();
  const { data: hoursData, isLoading: isHoursLoading } = useMyHours();
  const { data: profileData, isLoading: isProfileLoading } = useMyProfile();

  const rawAvailable =
    hoursData?.available ??
    hoursData?.hoursAvailable ??
    hoursData?.data?.available ??
    hoursData?.data?.hoursAvailable ??
    profileData?.hoursAvailable;

  const isLoading = isHoursLoading && isProfileLoading;
  const isValidBalance =
    !isLoading && rawAvailable !== undefined && rawAvailable !== null && !Number.isNaN(Number(rawAvailable));

  const formattedHours = isValidBalance ? formatHoursDisplay(Number(rawAvailable)) : "--:--";

  const isSelected = (skillName) => offeredSkills.some((s) => s.skillName === skillName);

  const filteredCategories = categories
    .map((cat) => ({
      ...cat,
      skills: cat.skills.filter((skill) => skill.toLowerCase().includes(searchQuery.trim().toLowerCase())),
    }))
    .filter((cat) => cat.skills.length > 0);

  const handleGoToHoursBank = (e) => {
    e.stopPropagation();
    navigate("/hours-bank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-2xl mx-auto flex flex-col gap-3"
      >
        <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary-blue leading-tight m-0">
          ما الذي <span className="text-golden-yellow">تتقنه</span> وتحب أن تشاركه؟
        </h1>
        <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed m-0">
          اختر المهارات التي تقدمها للآخرين. تحتاج إلى مهارة أساسية واحدة على الأقل، وتستطيع تعديل الباقي لاحقاً.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 flex flex-col gap-5">
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4, scale: 1.015 }}
            className="bg-primary-blue text-white rounded-2xl p-6 shadow-sm flex flex-col gap-3 text-right"
          >
            <div className="flex items-center justify-between">
              <motion.div
                animate={{ rotate: [0, 12, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="w-10 h-10 rounded-xl bg-golden-yellow text-primary-blue flex items-center justify-center shrink-0"
              >
                <Clock className="w-5 h-5" />
              </motion.div>

              <span className="px-3.5 py-1 rounded-full bg-white/10 text-golden-yellow font-sans text-xs font-bold">
                رصيدك الحالي
              </span>
            </div>

            <div className="flex items-baseline gap-1.5 pt-1">
              <span
                dir="ltr"
                className={`font-heading text-3xl sm:text-4xl font-extrabold text-golden-yellow leading-none ${
                  isLoading ? "animate-pulse" : ""
                }`}
              >
                {formattedHours}
              </span>
              <span className="font-sans text-sm font-bold text-white">ساعة متاحة</span>
            </div>

            <p className="font-sans text-xs text-white/80 leading-relaxed m-0">
              يمكنك استخدام رصيدك الحالي لطلب تعلم أي مهارة، وزيادته بمشاركة خبراتك.
            </p>

            <button
              type="button"
              onClick={handleGoToHoursBank}
              className="mt-1 inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-golden-yellow font-sans text-xs font-bold transition-colors cursor-pointer"
            >
              <span>بنك الساعات</span>
              <ArrowUpLeft className="w-4 h-4 shrink-0" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="bg-surface/70 border border-border-subtle rounded-2xl p-5 flex flex-col gap-4 text-right"
          >
            <div className="flex items-center justify-between border-b border-border-subtle pb-3">
              <h4 className="font-sans text-sm font-bold text-primary-blue m-0">ملخص اختياراتك</h4>
              <motion.span
                key={offeredSkills.length}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4 }}
                className="font-sans text-xs text-text-muted"
              >
                {offeredSkills.length} مهارات
              </motion.span>
            </div>

            <AnimatePresence mode="popLayout">
              {offeredSkills.length === 0 ? (
                <motion.p
                  key="empty-offered"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="font-sans text-xs text-text-muted py-3 text-center m-0"
                >
                  اختر مهارة واحدة على الأقل من القائمة لتحديدها كمهارة أساسية.
                </motion.p>
              ) : (
                <motion.ul key="offered-list" layout className="flex flex-col gap-2.5 m-0 p-0 list-none">
                  <AnimatePresence mode="popLayout">
                    {offeredSkills.map((item) => {
                      const isMain = primarySkill === item.skillName;
                      return (
                        <motion.li
                          key={item.skillName}
                          layout
                          initial={{ opacity: 0, x: 18 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -18, scale: 0.9 }}
                          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                          className="flex items-center justify-between gap-2 text-xs font-sans"
                        >
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-blue shrink-0" />
                            <span className="font-semibold text-text-primary">{item.skillName}</span>
                          </div>

                          {isMain ? (
                            <motion.span
                              initial={{ scale: 0.7 }}
                              animate={{ scale: 1 }}
                              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                              className="bg-golden-yellow text-primary-blue text-[10px] font-extrabold px-2.5 py-0.5 rounded-full"
                            >
                              أساسية
                            </motion.span>
                          ) : (
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => onSelectPrimary(item.skillName)}
                              className="text-[11px] text-primary-blue underline hover:opacity-80 cursor-pointer"
                            >
                              تعيين كأساسية
                            </motion.button>
                          )}
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </motion.ul>
              )}
            </AnimatePresence>

            <div className="flex flex-col gap-1.5 pt-2 border-t border-border-subtle">
              <label className="font-sans text-xs font-bold text-primary-blue">وصف قصير للمهارة الأساسية</label>
              <textarea
                rows={3}
                value={primaryDescription}
                onChange={(e) => setPrimaryDescription(e.target.value)}
                placeholder="مثال: أعلم المحادثة والقواعد للمبتدئين..."
                className="w-full p-3 rounded-xl bg-surface-elevated border border-border-subtle font-sans text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary-blue resize-none transition-shadow focus:shadow-2xs"
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8 bg-surface-elevated border border-border-subtle rounded-2xl p-5 sm:p-7 shadow-2xs flex flex-col gap-6"
        >
          <div className="relative">
            <Search className="w-4 h-4 text-text-muted absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن مهارة..."
              className="w-full h-11 pr-11 pl-4 rounded-xl bg-surface/60 border border-border-subtle font-sans text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary-blue transition-shadow focus:shadow-2xs"
            />
          </div>

          <div className="flex flex-col divide-y divide-border-subtle">
            {filteredCategories.map((category, catIdx) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.25 + Math.min(catIdx * 0.14, 0.7),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="py-5 first:pt-0 last:pb-0 flex flex-col gap-3 text-right"
              >
                <h3 className="font-sans text-sm font-bold text-primary-blue m-0">{category.name}</h3>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skillName) => {
                    const active = isSelected(skillName);
                    const isMain = primarySkill === skillName;

                    return (
                      <motion.button
                        key={skillName}
                        type="button"
                        whileHover={{ y: -3, scale: 1.04 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.25 }}
                        onClick={() =>
                          onToggleSkill({
                            categoryId: category.id,
                            categoryName: category.name,
                            skillName,
                          })
                        }
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-sans text-xs font-semibold transition-colors cursor-pointer border ${
                          active
                            ? "bg-primary-blue text-white border-primary-blue shadow-xs"
                            : "bg-surface-elevated text-text-secondary border-border-subtle hover:border-primary-blue/40 hover:text-primary-blue"
                        }`}
                      >
                        {isMain && (
                          <motion.span
                            initial={{ scale: 0.7 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.35 }}
                            className="bg-golden-yellow text-primary-blue text-[10px] font-extrabold px-2 py-0.5 rounded-full"
                          >
                            أساسية
                          </motion.span>
                        )}
                        <span>{skillName}</span>
                        {active && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <Check className="w-3.5 h-3.5 shrink-0" />
                          </motion.span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="pt-4 border-t border-border-subtle flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={offeredSkills.length > 0 ? { scale: 1.03, y: -2 } : {}}
            whileTap={offeredSkills.length > 0 ? { scale: 0.97 } : {}}
          >
            <Button
              type="button"
              disabled={offeredSkills.length === 0}
              onClick={onNextStep}
              size="md"
              className="bg-surface-elevated !text-[#0B2D7A] dark:!text-primary-blue border-2 border-[#0B2D7A] dark:border-primary-blue rounded-xl px-5 font-sans text-xs sm:text-sm font-bold hover:!bg-primary-blue hover:!text-white disabled:opacity-100 disabled:cursor-not-allowed gap-2"
            >
              <span>التالي: مهارات أريد تعلمها</span>
              <ChevronLeft className="w-4 h-4 shrink-0 text-current" />
            </Button>
          </motion.div>

          <span className="px-4 py-2 rounded-xl bg-surface text-text-muted font-sans text-xs font-semibold">رجوع</span>
        </div>

        <span className="font-sans text-xs text-text-muted">الخطوة 1 من 2</span>
      </motion.div>
    </motion.div>
  );
}

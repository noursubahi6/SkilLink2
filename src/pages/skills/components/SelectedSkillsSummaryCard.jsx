import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function SelectedSkillsSummaryCard({
  title = "ملخص اختياراتك",
  emptyText = "اختر مهارة واحدة على الأقل لتحديدها كمهارة أساسية.",
  selectedSkills = [],
  primarySkillId,
  onSetPrimary,
  onRemoveSkill,
  primaryDescription = "",
  onDescriptionChange,
  showDescription = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="w-full rounded-2xl bg-surface-elevated border border-border-subtle p-5 shadow-2xs text-right"
    >
      <div className="flex items-center justify-between border-b border-border-subtle pb-3 mb-4">
        <h2 className="font-sans text-sm font-bold text-primary-blue m-0">{title}</h2>
        <motion.span
          key={selectedSkills.length}
          initial={{ scale: 0.75, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="font-sans text-xs font-bold text-primary-blue bg-baby-blue px-2.5 py-0.5 rounded-full"
        >
          {selectedSkills.length} مهارات
        </motion.span>
      </div>

      <AnimatePresence mode="popLayout">
        {selectedSkills.length === 0 ? (
          <motion.p
            key="empty-summary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="font-sans text-xs text-text-muted text-center py-3 m-0"
          >
            {emptyText}
          </motion.p>
        ) : (
          <motion.ul key="selected-list" layout className="flex flex-col gap-3 mb-1 m-0 p-0 list-none">
            <AnimatePresence mode="popLayout">
              {selectedSkills.map((skill) => {
                const isPrimary = primarySkillId && skill.id === primarySkillId;
                return (
                  <motion.li
                    key={skill.id}
                    layout
                    initial={{ opacity: 0, x: 16, scale: 0.94 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -16, scale: 0.9 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center justify-between gap-2 font-sans text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-blue shrink-0" />
                      {onSetPrimary ? (
                        <button
                          type="button"
                          onClick={() => onSetPrimary(skill.id)}
                          className={`text-right truncate cursor-pointer transition-colors ${
                            isPrimary
                              ? "font-bold text-primary-blue"
                              : "font-semibold text-text-secondary hover:text-primary-blue"
                          }`}
                        >
                          {skill.title}
                        </button>
                      ) : (
                        <span className="font-bold text-primary-blue truncate">{skill.title}</span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {onSetPrimary &&
                        (isPrimary ? (
                          <motion.span
                            initial={{ scale: 0.7 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 450, damping: 20 }}
                            className="px-2.5 py-0.5 rounded-full bg-golden-yellow text-ink-black text-[10px] font-extrabold"
                          >
                            أساسية
                          </motion.span>
                        ) : (
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onSetPrimary(skill.id)}
                            className="text-[11px] text-primary-blue underline hover:opacity-80 cursor-pointer"
                          >
                            أساسية؟
                          </motion.button>
                        ))}
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.15, rotate: 90 }}
                        whileTap={{ scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => onRemoveSkill(skill.id)}
                        aria-label={`إزالة ${skill.title}`}
                        className="text-text-muted hover:text-error transition-colors cursor-pointer p-0.5"
                      >
                        <X className="w-3.5 h-3.5" />
                      </motion.button>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>
        )}
      </AnimatePresence>

      {showDescription && (
        <div className="pt-3.5 mt-3 border-t border-border-subtle flex flex-col gap-2">
          <label className="font-sans text-xs font-bold text-primary-blue">
            وصف قصير للمهارة الأساسية <span className="text-error">*</span>
          </label>
          <textarea
            rows={3}
            value={primaryDescription}
            onChange={(e) => onDescriptionChange?.(e.target.value)}
            placeholder="مثال: أعلّم المحادثة والقواعد للمبتدئين..."
            className="w-full rounded-xl border border-border-subtle bg-surface/60 p-3 font-sans text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary-blue resize-none transition-all duration-200 focus:shadow-2xs"
          />
        </div>
      )}
    </motion.div>
  );
}

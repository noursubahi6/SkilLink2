import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Plus } from "lucide-react";

export default function SkillSelectionCard({ skill, isSelected = false, onToggle, index = 0, showActionIcon = false }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [skill.imageUrl]);

  const hasValidImage = Boolean(skill.imageUrl) && !imgError;

  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6, scale: 1.015 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => onToggle(skill)}
      className={`group relative flex flex-col w-full h-[234px] rounded-2xl bg-surface-elevated overflow-hidden text-right transition-shadow duration-300 cursor-pointer border-2 ${
        isSelected
          ? "border-primary-blue shadow-md"
          : "border-border-subtle hover:border-primary-blue/50 hover:shadow-sm"
      }`}
    >
      <div className="relative w-full h-[176px] overflow-hidden bg-surface">
        {hasValidImage ? (
          <img
            src={skill.imageUrl}
            alt={skill.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-baby-blue text-primary-blue font-sans font-bold text-sm">
            {skill.categoryName}
          </div>
        )}

        <motion.span
          whileHover={{ scale: 1.05 }}
          className="absolute top-3 right-3 px-3 py-1 rounded-full bg-surface-elevated/95 text-primary-blue font-sans text-xs font-bold shadow-2xs backdrop-blur-xs"
        >
          {skill.categoryName}
        </motion.span>

        <AnimatePresence>
          {isSelected && (
            <motion.span
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 45 }}
              transition={{ type: "spring", stiffness: 450, damping: 22 }}
              className="absolute top-3 left-3 w-7 h-7 rounded-full bg-primary-blue text-surface-elevated flex items-center justify-center shadow-sm"
            >
              <Check className="w-4 h-4 stroke-[3]" />
            </motion.span>
          )}
        </AnimatePresence>

        {isSelected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-primary-blue/10 pointer-events-none"
          />
        )}
      </div>

      <div className="flex-1 w-full px-4 flex items-center justify-between gap-2 bg-surface-elevated">
        <h3 className="font-sans font-bold text-[15px] leading-[22.5px] text-primary-blue line-clamp-1 m-0 group-hover:translate-x-[-2px] transition-transform duration-200">
          {skill.title}
        </h3>

        {showActionIcon ? (
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
              isSelected
                ? "bg-primary-blue text-surface-elevated"
                : "border border-border-subtle text-text-muted group-hover:border-primary-blue group-hover:text-primary-blue"
            }`}
          >
            {isSelected ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : <Plus className="w-3.5 h-3.5" />}
          </span>
        ) : (
          isSelected && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-2 h-2 rounded-full bg-golden-yellow shrink-0"
            />
          )
        )}
      </div>
    </motion.button>
  );
}

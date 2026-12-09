import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";

export default function CategoryFilterCard({ categories = [], totalCount = 0, selectedCategoryId, onSelectCategory }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const allItems = [{ id: null, name: "الكل", count: totalCount }, ...categories];

  const activeCategory = allItems.find((cat) => cat.id === selectedCategoryId) || allItems[0];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <motion.div
      ref={dropdownRef}
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full rounded-2xl bg-surface-elevated border border-border-subtle p-5 shadow-2xs"
    >
      <h2 className="font-sans text-sm font-bold text-primary-blue mb-3 text-right m-0">فلتر التصنيفات</h2>

      <motion.button
        type="button"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-baby-blue border border-border-subtle hover:border-primary-blue text-primary-blue font-sans text-sm font-bold transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <span>{activeCategory.name}</span>
          <motion.span
            key={activeCategory.count}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="text-xs px-2 py-0.5 rounded-full bg-surface-elevated text-primary-blue font-bold"
          >
            {activeCategory.count}
          </motion.span>
        </div>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center"
        >
          <ChevronDown className="w-4 h-4 text-primary-blue" />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 flex flex-col gap-1 rounded-xl bg-surface-elevated border border-border-subtle p-1.5 shadow-md m-0 list-none overflow-hidden"
          >
            {allItems.map((cat, idx) => {
              const isActive = selectedCategoryId === cat.id;
              return (
                <motion.li
                  key={cat.id ?? "all"}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg font-sans text-xs transition-colors cursor-pointer ${
                      isActive
                        ? "bg-baby-blue text-primary-blue font-bold"
                        : "text-text-secondary hover:bg-surface font-medium"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{cat.name}</span>
                      {isActive && (
                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>
                          <Check className="w-3.5 h-3.5 text-primary-blue" />
                        </motion.span>
                      )}
                    </div>
                    <span className="text-[11px] text-text-muted font-semibold">{cat.count}</span>
                  </button>
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

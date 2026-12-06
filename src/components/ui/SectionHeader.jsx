import React from "react";
import { motion } from "framer-motion";

export default function SectionHeader({
  eyebrow,
  title,
  highlightText,
  highlightColor = "var(--golden-yellow)",
  highlightBlock = false,
  highlightUnderline = false,
  titleColor = "var(--primary-blue)",
  description,
  align = "center",
  size = "md",
  showDivider = false,
  className = "",
}) {
  const isRight = align === "right";

  const titleSizes = {
    lg: "text-2xl sm:text-3xl xl:text-[42px] leading-[1.35]",
    md: "text-xl sm:text-2xl xl:text-[34px] leading-[1.4]",
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.12,
          },
        },
      }}
      className={`w-full block ${isRight ? "text-right" : "text-center"} ${className}`}
    >
      {eyebrow && (
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className={`mb-3.5 flex ${isRight ? "justify-start" : "justify-center"}`}
        >
          {eyebrow}
        </motion.div>
      )}

      <motion.h2
        variants={{
          hidden: { opacity: 0, y: 16 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          },
        }}
        style={{ color: titleColor }}
        className={`w-full font-heading font-bold tracking-tight break-normal whitespace-normal ${
          titleSizes[size] || titleSizes.md
        }`}
      >
        {title}
        {highlightText && (
          <span
            style={{ color: highlightColor }}
            className={`font-heading ${highlightBlock ? "block mt-1.5" : "inline mr-2"} ${
              highlightUnderline
                ? 'relative inline-block pb-1 after:content-[""] after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[3px] after:bg-golden-yellow after:rounded-full'
                : ""
            }`}
          >
            {highlightText}
          </span>
        )}
      </motion.h2>

      {description && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className={`w-full mt-3.5 font-sans text-sm sm:text-[15px] xl:text-[17px] leading-[1.85] text-text-muted font-normal break-normal whitespace-normal ${
            isRight ? "max-w-[650px]" : "max-w-[650px] mx-auto"
          }`}
        >
          {description}
        </motion.p>
      )}

      {showDivider && (
        <motion.div
          variants={{
            hidden: { opacity: 0, scaleX: 0.6 },
            visible: {
              opacity: 1,
              scaleX: 1,
              transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="mt-5 flex items-center justify-center gap-2.5"
        >
          <span className="w-10 h-[1.5px] bg-golden-yellow/40 rounded-full" />
          <motion.span
            animate={{ scale: [1, 1.35, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-2 h-2 rounded-full bg-golden-yellow"
          />
          <span className="w-10 h-[1.5px] bg-golden-yellow/40 rounded-full" />
        </motion.div>
      )}
    </motion.div>
  );
}

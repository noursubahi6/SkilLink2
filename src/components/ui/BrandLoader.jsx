import { motion } from "framer-motion";

export default function BrandLoader({
  text = "جاري التحميل...",
  overlay = false,
}) {
  return (
    <div
      dir="rtl"
      className={
        overlay
          ? "absolute inset-0 z-30 rounded-[12px] bg-surface-elevated/85 backdrop-blur-xs flex flex-col items-center justify-center gap-3 p-6"
          : "flex flex-col items-center justify-center gap-3 py-10 w-full"
      }
    >
      <div className="w-20 h-20 flex items-center justify-center">
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* القوس العلوي - أزرق سماوي */}
          <motion.path
            d="M 82 36 C 68 20, 38 22, 30 44 C 24 60, 36 70, 56 64 C 44 62, 38 52, 43 42 C 49 31, 68 31, 82 36 Z"
            fill="#60B5FF"
            initial={{ pathLength: 0, opacity: 0.3, scale: 0.9 }}
            animate={{
              opacity: [0.6, 1, 1, 0.6],
              scale: [0.94, 1, 1, 0.94],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* القوس الداخلي العلوي - أزرق كحلي */}
          <motion.path
            d="M 30 44 C 28 58, 42 68, 62 63 C 48 61, 39 53, 42 43 Z"
            fill="#142B50"
            animate={{
              opacity: [0.5, 1, 1, 0.5],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* القوس السفلي - أزرق سماوي */}
          <motion.path
            d="M 38 84 C 52 100, 82 98, 90 76 C 96 60, 84 50, 64 56 C 76 58, 82 68, 77 78 C 71 89, 52 89, 38 84 Z"
            fill="#60B5FF"
            animate={{
              opacity: [0.6, 1, 1, 0.6],
              scale: [0.94, 1, 1, 0.94],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* القوس الداخلي السفلي - أزرق كحلي */}
          <motion.path
            d="M 90 76 C 92 62, 78 52, 58 57 C 72 59, 81 67, 78 77 Z"
            fill="#142B50"
            animate={{
              opacity: [0.5, 1, 1, 0.5],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* النقطة الصفراء العلوية المتحركة */}
          <motion.circle
            r="5.5"
            fill="#FBBF24"
            initial={{ cx: 82, cy: 26, opacity: 0 }}
            animate={{
              cx: [82, 46, 68, 68],
              cy: [26, 48, 36, 36],
              opacity: [0, 1, 1, 0],
              scale: [0.7, 1, 1.08, 0.7],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* النقطة الصفراء السفلية المتحركة */}
          <motion.circle
            r="5.5"
            fill="#FBBF24"
            initial={{ cx: 38, cy: 94, opacity: 0 }}
            animate={{
              cx: [38, 74, 52, 52],
              cy: [94, 72, 84, 84],
              opacity: [0, 1, 1, 0],
              scale: [0.7, 1, 1.08, 0.7],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </svg>
      </div>

      {text && (
        <span className="font-sans text-sm font-bold text-primary-blue">
          {text}
        </span>
      )}
    </div>
  );
}
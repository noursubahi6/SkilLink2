import { motion } from "framer-motion";
import logoImg from "../../assets/logo.png";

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
      <div className="relative w-25 h-25 flex items-center justify-center">
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-golden-yellow/40 border-t-primary-blue"
          animate={{ rotate: 360 }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.img
          src={logoImg}
          alt="Skillink"
          className="w-20 h-20 object-contain"
          animate={{
            scale: [0.92, 1.06, 0.92],
            opacity: [0.85, 1, 0.85],
          }}
          transition={{
          duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {text && (
        <span className="font-sans text-sm font-bold text-primary-blue">
          {text}
        </span>
      )}
    </div>
  );
}
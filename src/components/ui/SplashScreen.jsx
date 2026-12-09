import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoIntroVideo from "../../assets/skillink.mp4";

export default function SplashScreen({ onFinish }) {
  const [isVisible, setIsVisible] = useState(() => {
    return !sessionStorage.getItem("skillink_splash_shown");
  });

  const handleClose = () => {
    sessionStorage.setItem("skillink_splash_shown", "true");
    setIsVisible(false);
    onFinish?.();
  };

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(handleClose, 4500);
    return () => clearTimeout(timer);
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] bg-white dark:bg-surface-elevated flex items-center justify-center overflow-hidden"
        >
          <video
  src={logoIntroVideo}
  autoPlay
  muted
  playsInline
  onEnded={handleClose}
  style={{ clipPath: "inset(2px 8px 2px 2px)" }}
  className="w-full max-w-[420px] sm:max-w-[520px] h-auto object-contain pointer-events-none mix-blend-multiply dark:mix-blend-normal"
/>
          <button
            type="button"
            onClick={handleClose}
            className="absolute bottom-8 left-8 font-sans text-xs font-bold text-text-muted hover:text-primary-blue px-3.5 py-1.5 rounded-full bg-surface/80 border border-border-subtle transition-colors cursor-pointer"
          >
            تخطي
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

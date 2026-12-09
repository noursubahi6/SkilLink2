import { motion } from "motion/react";
import Button from "../../../components/ui/Button";
import SkillLinkIcon from "../../../components/ui/SkillLinkIcon";

export default function RegisterButton({ isPending }) {
  return (
    <motion.div
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.14, ease: "easeOut" }}
      className="w-full touch-manipulation"
      style={{ marginTop: "2px" }}
    >
      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isPending}
        className="w-full h-[40px] touch-manipulation transition-all duration-150 inline-flex items-center justify-center gap-2 !rounded-[9px]"
        style={{
          backgroundColor: "var(--primary-blue)",
          color: "#FFFFFF",
          boxShadow: "0 2px 5px rgba(18, 49, 125, 0.16)",
        }}
      >
        <SkillLinkIcon name="ArrowRight" size={18} />
        <span>{isPending ? "جاري إنشاء الحساب..." : "إنشاء الحساب وبدء الرحلة"}</span>
      </Button>
    </motion.div>
  );
}

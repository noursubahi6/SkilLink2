import { Link } from "react-router-dom";
import SkillLinkIcon from "../../../components/ui/SkillLinkIcon";

export default function LoginBottom() {
  return (
    <>
      <p
        className="text-center text-xs sm:text-sm"
        style={{
          color: "var(--text-muted)",
          marginTop: "17px",
          marginBottom: "0",
        }}
      >
        ليس لديك حساب بعد؟{" "}
        <Link
          to="/register"
          className="font-bold touch-manipulation transition-opacity hover:underline"
          style={{ color: "var(--primary-blue)" }}
        >
          أنشئ حساباً جديداً مجاناً
        </Link>
      </p>

      <div
        className="mt-[25px] flex flex-wrap items-center justify-center gap-[7px] border-t pt-[18px] text-center text-[10px] sm:text-xs"
        style={{
          borderColor: "var(--border-subtle)",
          color: "var(--text-muted)",
        }}
      >
        <SkillLinkIcon
          name="CheckCircle2"
          size={14}
          color="var(--color-success)"
        />
        <span>
          منصة التبادل المعرفي التشاركي التكافلي الأولى في العالم العربي
        </span>
      </div>
    </>
  );
}
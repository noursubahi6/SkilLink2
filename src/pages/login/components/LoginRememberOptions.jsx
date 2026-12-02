import { Link } from "react-router-dom";

export default function LoginRememberOptions({ register }) {
  return (
    <div
      className="flex w-full flex-wrap items-center justify-between text-xs sm:text-sm"
      style={{ gap: "10px", marginTop: "2px" }}
    >
      <label
        className="inline-flex cursor-pointer select-none items-center touch-manipulation"
        style={{ gap: "7px" }}
      >
        <input
          type="checkbox"
          {...register("remember")}
          className="cursor-pointer rounded"
          style={{ accentColor: "var(--primary-blue)" }}
        />
        <span style={{ color: "var(--text-muted)" }}>
          تذكرني على هذا الجهاز
        </span>
      </label>

      <Link
        to="/forgot-password"
        className="font-bold touch-manipulation transition-opacity hover:underline"
        style={{ color: "var(--primary-blue)" }}
      >
        نسيت كلمة المرور؟
      </Link>
    </div>
  );
}

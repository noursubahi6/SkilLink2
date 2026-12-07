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

      <button
        type="button"
        className="font-bold touch-manipulation transition-colors duration-200 hover:underline active:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{
          color: "var(--primary-blue)",
          background: "transparent",
          border: 0,
          padding: 0,
          cursor: "pointer",
        }}
      >
        نسيت كلمة المرور؟
      </button>
    </div>
  );
}

export default function GoogleRegisterButton() {
  return (
    <div className="mt-4 flex flex-col items-center gap-3">
      <p className="m-0 text-xs" style={{ color: "var(--text-muted)" }}>
        أو التسجيل عبر
      </p>

      <button
        type="button"
        disabled
        title="سيتم تفعيل التسجيل عبر Google بعد إعداد الربط مع الباك إند"
        className="flex w-full items-center justify-center gap-2 border-b pb-3 text-xs sm:text-sm opacity-70 cursor-not-allowed"
        style={{
          borderColor: "var(--border-subtle)",
          color: "var(--text-muted)",
          background: "transparent",
        }}
      >
        <span
          aria-hidden="true"
          className="font-extrabold text-base"
          style={{
            fontFamily: "Arial, sans-serif",
            background:
              "conic-gradient(from -45deg, #4285F4 0deg 90deg, #34A853 90deg 180deg, #FBBC05 180deg 250deg, #EA4335 250deg 360deg)",
            color: "transparent",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
          }}
        >
          G
        </span>
        <span>التسجيل السريع بواسطة Google</span>
      </button>

      <p className="m-0 text-[10px] text-center" style={{ color: "var(--text-muted)" }}>
        سيتم تفعيل التسجيل عبر Google بعد تجهيز إعدادات الربط.
      </p>
    </div>
  );
}
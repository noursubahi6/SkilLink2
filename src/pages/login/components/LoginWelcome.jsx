import Eyebrow from "../../../components/ui/Eyebrow";

export default function LoginWelcome() {
  return (
    <div className="mb-6 flex flex-col items-start">
      <div className="mb-3">
        <Eyebrow
          color="var(--golden-yellow)"
          style={{
            backgroundColor: "var(--surface)",
            border: "1px solid var(--border-subtle)",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
            borderRadius: "30px",
            padding: "7px 15px",
          }}
        >
          <span
            aria-hidden="true"
            className="inline-block h-[6px] w-[6px] shrink-0 rounded-full"
            style={{ backgroundColor: "var(--golden-yellow)" }}
          />
          <span style={{ color: "var(--golden-yellow)" }}>
            أهلاً بعودتك مجدداً
          </span>
        </Eyebrow>
      </div>

      <div className="flex w-full flex-col gap-2 text-right">
        <h1
          className="m-0 text-[26px] sm:text-[30px] font-extrabold leading-tight"
          style={{ color: "var(--primary-blue)" }}
        >
          أهلاً بعودتك!
        </h1>
        <p
          className="m-0 text-xs sm:text-sm leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          سجّل دخولك وتابع رحلة تبادل المهارات واستثمار رصيد ساعاتك.
        </p>
      </div>
    </div>
  );
}
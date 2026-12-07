
import { Link } from "react-router-dom";

export default function TermsCheckbox({ register, error }) {
  return (
    <div>
      <label className="flex cursor-pointer select-none items-start gap-2 text-right text-xs sm:text-sm touch-manipulation">
        <input
          type="checkbox"
          {...register("terms", {
            required: "يجب الموافقة على الشروط والأحكام لإنشاء الحساب",
          })}
          className="mt-[3px] shrink-0 cursor-pointer rounded"
          style={{
            accentColor: "var(--primary-blue)",
          }}
        />

        <span style={{ color: "var(--text-muted)" }}>
          أوافق على{" "}

          <Link
            to="/terms"
            className="font-bold hover:underline"
            style={{ color: "var(--primary-blue)" }}
          >
            الشروط والأحكام
          </Link>

          {" "}و

          <Link
            to="/safety-charter"
            className="font-bold hover:underline"
            style={{ color: "var(--primary-blue)" }}
          >
            ميثاق الأمان والضمان
          </Link>

          {" "}التكافلي لبناء الساعات.
        </span>
      </label>

      {error && (
        <p
          role="alert"
          className="mt-1 text-right text-xs font-medium"
          style={{
            color: "var(--color-error)",
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
}

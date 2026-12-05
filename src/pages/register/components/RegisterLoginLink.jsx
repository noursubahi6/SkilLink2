
import { Link } from "react-router-dom";

export default function RegisterLoginLink() {
  return (
    <div
      className="flex flex-col items-center gap-3 text-center"
      style={{
        color: "var(--text-muted)",
        marginTop: "17px",
      }}
    >
      {/* الانتقال إلى تسجيل الدخول */}
      <p className="text-xs sm:text-sm m-0">
        لديك حساب بالفعل؟{" "}
        <Link
          to="/login"
          className="font-bold transition-opacity hover:underline"
          style={{ color: "var(--primary-blue)" }}
        >
          تسجيل الدخول
        </Link>
      </p>

      {/* الانتقال إلى تسجيل حساب شركة */}
      <p className="text-xs sm:text-sm m-0">
        تمثل شركة؟{" "}
        <Link
          to="/register/company"
          className="font-bold transition-opacity hover:underline"
          style={{ color: "var(--primary-blue)" }}
        >
          إنشاء حساب كشركة
        </Link>
      </p>
    </div>
  );
}

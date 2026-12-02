import { Link } from "react-router-dom";

export default function RegisterLoginLink() {
  return (
    <p
      className="text-center text-xs sm:text-sm"
      style={{
        color: "var(--text-muted)",
        marginTop: "17px",
        marginBottom: "0",
      }}
    >
      لديك حساب بالفعل؟{" "}
      <Link
        to="/login"
        className="font-bold touch-manipulation transition-opacity hover:underline"
        style={{ color: "var(--primary-blue)" }}
      >
        تسجيل الدخول
      </Link>
    </p>
  );
}

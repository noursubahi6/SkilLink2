import { Link } from "react-router-dom";

export default function MembershipCtaSection() {
  return (
    <section
      dir="rtl"
      aria-labelledby="membership-cta-heading"
      className="w-full border-t border-[#E6EAF2] bg-white py-14 sm:py-16"
    >
      <div className="skillink-container flex flex-col items-center text-center">
        <h2
          id="membership-cta-heading"
          className="m-0 font-heading text-2xl sm:text-4xl font-extrabold text-[#12377F]"
        >
          هل أنت مستعد لتطوير مهاراتك اليوم؟
        </h2>
        <p className="mt-3 mb-7 max-w-2xl font-sans text-xs sm:text-sm leading-7 text-[#6E788E]">
          استفد من رصيد ساعاتك الحالي واختر مهارتك وشريكك في التبادل.
        </p>

        <div className="flex flex-col-reverse sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <Link
            to="/time-bank"
            className="inline-flex h-11 w-full sm:w-auto min-w-[150px] items-center justify-center rounded-xl bg-[#12377F] px-6 font-sans text-xs sm:text-sm font-bold text-white shadow-xs transition hover:bg-[#0D2B68]"
          >
            بنك الساعات
          </Link>
          
          <Link
            to="/discover"
            className="inline-flex h-11 w-full sm:w-auto min-w-[180px] items-center justify-center rounded-xl border border-[#C9D5EA] bg-white px-6 font-sans text-xs sm:text-sm font-bold text-[#12377F] transition hover:bg-[#F4F7FC]"
          >
            ابدأ التبادل واختر شريكك
          </Link>

          
        </div>
      </div>
    </section>
  );
}
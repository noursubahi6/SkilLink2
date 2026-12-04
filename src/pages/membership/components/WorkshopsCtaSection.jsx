import Button from "../../../components/ui/Button";

export default function WorkshopsCtaSection() {
  return (
    <section className="py-14 sm:py-16 bg-surface-elevated">
      <div className="skillink-container text-center max-w-2xl mx-auto flex flex-col items-center gap-4">
        <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-primary-blue m-0">
          هل أنت مستعد لتطوير مهاراتك اليوم؟
        </h2>

        <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed m-0">
          استفد من رصيد ساعاتك الحالي أو انضم إلى ورش العمل والمواسم التفاعلية لتوسيع شبكة علاقاتك المهنية.
        </p>

        <div className="pt-2">
          <Button
            to="/workshops"
            size="md"
            className="!rounded-xl !bg-primary-blue !text-on-primary px-8 hover:opacity-90"
          >
            ورش العمل والمواسم
          </Button>
        </div>
      </div>
    </section>
  );
}
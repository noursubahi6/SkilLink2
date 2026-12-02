import { BadgeCheck, UserPlus } from "lucide-react";
import Eyebrow from "../../../components/ui/Eyebrow";
import SectionHeader from "../../../components/ui/SectionHeader";
import Button from "../../../components/ui/Button";
import WelcomeGiftCard from "./WelcomeGiftCard";

export default function HomeCtaSection() {
  return (
    <section dir="rtl" className="py-section-y bg-surface-elevated">
      <div className="skillink-container">
        {/* البطاقة الكبيرة البيضاء ذات الحواف الدائرية والظل */}
        <div className="bg-surface-elevated border border-border-subtle rounded-[24px] p-6 sm:p-10 lg:p-14 shadow-[0_14px_40px_rgba(11,45,122,0.07)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* العمود الأيمن: الترويسة + الوصف + زر إنشاء الحساب */}
            <div className="lg:col-span-7 flex flex-col items-start gap-5 text-right">
              <Eyebrow className="!text-golden-yellow !border-golden-yellow/30">
                <span className="inline-flex items-center gap-1.5 text-golden-yellow">
                  <BadgeCheck className="w-4 h-4 shrink-0" />
                  <span>التسجيل مجاني 100% وبدون أي عمولات خفية</span>
                </span>
              </Eyebrow>

              <SectionHeader
                align="right"
                size="md"
                title={
                  <>
                    مهارتك هي عملتك الحقيقية..
                    <br />
                    انضم إلى مجتمع «مهارة بمهارة» اليوم وابدأ
                    <br />
                    رحلتك التبادلية!
                  </>
                }
                description="لا تجعل نقص السيولة المالية عائقاً أمام تطورك المهني أو شغفك الشخصي. الآلاف من الخبراء، والطلاب، والمصممين، والحرفيين بانتظار تبادل خبراتهم معك الآن."
              />

              <div className="pt-1">
                <Button
                  to="/register"
                  size="lg"
                  className="!bg-primary-blue !text-white rounded-xl px-7 font-sans text-sm font-bold hover:opacity-90 shadow-xs gap-2"
                >
                  <span>أنشئ حسابك وابدأ التبادل</span>
                  <UserPlus className="w-4 h-4 shrink-0" />
                </Button>
              </div>
            </div>

            {/* العمود الأيسر: بطاقة الهدية الترحيبية */}
            <div className="lg:col-span-5">
              <WelcomeGiftCard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
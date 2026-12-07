import { useEffect, useMemo, useState } from "react";

import { usePaymentPrices, useSubscribePremium, usePurchaseHours } from "../../hooks/payments/usePayments";
import MembershipHeroSection from "./components/MembershipHeroSection";
import MembershipPlanCard from "./components/MembershipPlanCard";
import HourPackageCard from "./components/HourPackageCard";
import MembershipCtaSection from "./components/MembershipCtaSection";
import PurchasePackageModal from "./components/PurchasePackageModal";
import { useMyProfile } from "../../hooks/user/useProfile";
import SectionHeader from "../../components/ui/SectionHeader";

const FREE_PLAN_FEATURES = [
  "تبادل المهارات الأساسي مع أعضاء المنصة",
  "إنشاء وتخصيص الملف الشخصي القياسي",
  "الوصول الكامل إلى مجتمع مهارة بمهارة",
];

const PREMIUM_PLAN_FEATURES = [
  "ظهور أفضل للملف الشخصي في نتائج البحث",
  "مزايا إضافية للأعضاء وشارات توثيق مميزة",
  "أولوية في بعض الخدمات وطلبات التبادل",
  "خصائص حصرية وإحصائيات متقدمة للأداء",
];

export default function PlansAndMembershipsPage() {
  const [feedbackMsg, setFeedbackMsg] = useState({ type: "", text: "" });
  const [selectedPlan, setSelectedPlan] = useState("PREMIUM");
  const [selectedPackageId, setSelectedPackageId] = useState(2);
  const [modalPackage, setModalPackage] = useState(null);
  const [modalError, setModalError] = useState("");

  const { data: profile } = useMyProfile();
  const { data: pricesData, isLoading: isPricesLoading } = usePaymentPrices();
  const subscribeMutation = useSubscribePremium();
  const purchaseHoursMutation = usePurchaseHours();

  // حالة اشتراك العضو الحقيقية من الباك إند
  const isUserPremium = useMemo(() => {
    if (!profile) return false;
    if (profile.isPremium) return true;
    if (profile.untilPremium) {
      return new Date(profile.untilPremium) > new Date();
    }
    return false;
  }, [profile]);

  useEffect(() => {
    setSelectedPlan(isUserPremium ? "PREMIUM" : "FREE");
  }, [isUserPremium]);

  // النزول السلس إلى قسم باقات الساعات عند القدوم بالهاش #buy-hours-packages
  useEffect(() => {
    if (window.location.hash === "#buy-hours-packages") {
      const el = document.getElementById("buy-hours-packages");
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    }
  }, []);

  // استخراج العملة وسعر العضوية المميزة حصراً من الباك إند
  const currencyLabel = pricesData?.currency || "ر.س";
  const rawPremiumPrice = pricesData?.premiumPrice ?? pricesData?.premiumMonthlyPrice ?? pricesData?.premium;

  const premiumPriceLabel = isPricesLoading
    ? "..."
    : rawPremiumPrice != null
      ? `${rawPremiumPrice} ${currencyLabel}`
      : "--";

  // بناء الباقات حصراً من بيانات GET /api/payments/prices
  const hourPackages = useMemo(() => {
    if (!pricesData) return [];

    if (Array.isArray(pricesData.packages) && pricesData.packages.length > 0) {
      return pricesData.packages.map((p, idx) => ({
        id: p.id ?? idx + 1,
        name: p.name,
        hours: Number(p.hours),
        price: Number(p.price),
        currency: p.currency || currencyLabel,
        isPopular: Boolean(p.isPopular || idx === 1),
      }));
    }

    const unitPrice = Number(pricesData.hourPrice ?? pricesData.pricePerHour ?? pricesData.hour ?? 0);
    if (!unitPrice) return [];

    return [
      {
        id: 1,
        name: "الباقة الأساسية",
        hours: 1,
        price: unitPrice * 1,
        currency: currencyLabel,
        isPopular: false,
      },
      {
        id: 2,
        name: "الباقة المتوسطة",
        hours: 3,
        price: unitPrice * 3,
        currency: currencyLabel,
        isPopular: true,
      },
      {
        id: 3,
        name: "الباقة المتقدمة",
        hours: 5,
        price: unitPrice * 5,
        currency: currencyLabel,
        isPopular: false,
      },
    ];
  }, [pricesData, currencyLabel]);

  const handleSelectFreePlan = () => {
    setSelectedPlan("FREE");
    setFeedbackMsg({
      type: "success",
      text: isUserPremium
        ? "عضويتك المميزة سارية حالياً حتى نهاية الفترة المدفوعة."
        : "أنت مشترك حالياً في العضوية المجانية.",
    });
  };

  const handleSubscribePremium = () => {
    setSelectedPlan("PREMIUM");
    if (isUserPremium) {
      setFeedbackMsg({
        type: "success",
        text: "أنت مشترك بالفعل في العضوية المميزة.",
      });
      return;
    }

    setFeedbackMsg({ type: "", text: "" });
    subscribeMutation.mutate(undefined, {
      onSuccess: (res) => {
        if (res?.checkoutUrl || res?.url) {
          window.location.href = res.checkoutUrl || res.url;
          return;
        }
        setFeedbackMsg({
          type: "success",
          text: "تم تفعيل اشتراكك في العضوية المميزة بنجاح!",
        });
      },
      onError: (err) => {
        const msg = err?.response?.data?.message || "تعذر إتمام الاشتراك حالياً.";
        setFeedbackMsg({
          type: "error",
          text: Array.isArray(msg) ? msg.join(" • ") : msg,
        });
      },
    });
  };

  // فتح النافذة المنبثقة عند الضغط على زر "شراء الباقة"
  const handleOpenPurchaseModal = (pkg) => {
    setModalError("");
    setModalPackage(pkg);
  };

  // تأكيد الدفع من داخل النافذة المنبثقة (POST /api/payments/hours)
  const handleConfirmPurchase = (pkg) => {
    setModalError("");
    setFeedbackMsg({ type: "", text: "" });

    purchaseHoursMutation.mutate(pkg.hours, {
      onSuccess: (res) => {
        setModalPackage(null);
        if (res?.checkoutUrl || res?.url) {
          window.location.href = res.checkoutUrl || res.url;
          return;
        }
        setFeedbackMsg({
          type: "success",
          text: `تمت إضافة ${pkg.hours} ${pkg.hours === 1 ? "ساعة" : "ساعات"} إلى رصيدك بنجاح!`,
        });
      },
      onError: (err) => {
        const msg = err?.response?.data?.message || "تعذر إتمام عملية الدفع حالياً.";
        setModalError(Array.isArray(msg) ? msg.join(" • ") : msg);
      },
    });
  };

  return (
    <main dir="rtl" className="min-h-screen bg-bg-neutral">
      {/* 1. الهيرو وكارت الساعات المتاحة الحقيقية */}
      <MembershipHeroSection />

      {/* رسالة الحالة بعد الدفع أو الاشتراك */}
      {feedbackMsg.text && (
        <div className="skillink-container pt-6">
          <div
            className={`rounded-2xl px-5 py-3.5 font-sans text-xs sm:text-sm font-bold text-center border ${
              feedbackMsg.type === "success"
                ? "bg-success/10 text-success border-success/30"
                : "bg-error/10 text-error border-error/30"
            }`}
          >
            {feedbackMsg.text}
          </div>
        </div>
      )}

      {/* 2. قسم عضويات الأفراد */}
      <section className="py-14 sm:py-16 bg-surface-elevated">
        <div className="skillink-container flex flex-col gap-10">
          <SectionHeader
            badge="عضويات الأفراد"
            title="اختر عضويتك المناسبة"
            subtitle="قارن بين العضوية المجانية والعضوية المميزة واختر ما يناسب أهدافك في تبادل المهارات."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full">
            <MembershipPlanCard
              title="العضوية المجانية"
              subtitle="مثالية للبدء في تبادل المهارات"
              priceLabel="مجاناً"
              pricePeriod="/ مدى الحياة"
              features={FREE_PLAN_FEATURES}
              isPremium={false}
              isSelected={selectedPlan === "FREE"}
              isCurrentPlan={!isUserPremium}
              buttonText={!isUserPremium ? "خطتك الحالية" : "العضوية المجانية"}
              onSelect={() => setSelectedPlan("FREE")}
              onAction={handleSelectFreePlan}
            />

            <MembershipPlanCard
              title="العضوية المميزة"
              subtitle="للمحترفين الباحثين عن أولوية وظهور أكبر"
              priceLabel={premiumPriceLabel}
              pricePeriod="/ شهرياً"
              features={PREMIUM_PLAN_FEATURES}
              isPremium={true}
              isSelected={selectedPlan === "PREMIUM"}
              isCurrentPlan={isUserPremium}
              badgeText="الأكثر تميزاً"
              buttonText={isUserPremium ? "مشترك حالياً" : "اشترك في العضوية المميزة"}
              onSelect={() => setSelectedPlan("PREMIUM")}
              onAction={handleSubscribePremium}
              isLoading={subscribeMutation.isPending}
            />
          </div>
        </div>
      </section>

      {/* 3. قسم شراء باقات ساعات إضافية */}
      <section
        id="buy-hours-packages"
        className="scroll-mt-20 py-14 sm:py-16 bg-secondary-blue/10 border-y border-border-subtle"
      >
        <div className="skillink-container flex flex-col gap-10">
          <SectionHeader
            title="شراء باقات ساعات إضافية"
            subtitle="هل تحتاج إلى ساعات إضافية لحجز جلسات تعلم مهارات جديدة؟ اختر الباقة المناسبة وأضفها فوراً إلى رصيدك."
          />

          {isPricesLoading ? (
            <p className="text-center font-sans text-xs text-text-muted">جاري تحميل الباقات من السيرفر...</p>
          ) : hourPackages.length === 0 ? (
            <p className="text-center font-sans text-xs text-text-muted">لا توجد باقات متاحة حالياً.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full">
              {hourPackages.map((pkg, idx) => (
                <HourPackageCard
                  key={pkg.id}
                  pkg={pkg}
                  index={idx}
                  isSelected={selectedPackageId === pkg.id}
                  onSelect={(id) => setSelectedPackageId(id)}
                  onOpenModal={handleOpenPurchaseModal}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. قسم الدعوة لاتخاذ إجراء في نهاية الصفحة */}
      <MembershipCtaSection />

      {/* 5. النافذة المنبثقة لتأكيد شراء الباقة */}
      <PurchasePackageModal
        pkg={modalPackage}
        isOpen={Boolean(modalPackage)}
        isSubmitting={purchaseHoursMutation.isPending}
        errorMsg={modalError}
        onClose={() => setModalPackage(null)}
        onConfirm={handleConfirmPurchase}
      />
    </main>
  );
}
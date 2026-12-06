import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Check } from "lucide-react";
import {
  useCategoriesWithSkills,
  useSaveOnboardingSkills,
} from "../../hooks/skills/useSkillsOnboarding";
import { useAuthStore } from "../../store/useAuthStore";
import StepOneOfferedSkills from "./components/StepOneOfferedSkills";
import StepTwoWantedSkills from "./components/StepTwoWantedSkills";
import BrandLoader from "../../components/ui/BrandLoader";

const DRAFT_KEY = "skillink_onboarding_step1_draft";

export default function ExploreSkillsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { data: categories = [], isLoading } = useCategoriesWithSkills();
  const saveMutation = useSaveOnboardingSkills();

  const [currentStep, setCurrentStep] = useState(1); // 1 أو 2
  const [searchQuery, setSearchQuery] = useState("");

  // حالة الخطوة 1: المهارات التي أقدمها
  const [offeredSkills, setOfferedSkills] = useState([]);
  const [primarySkill, setPrimarySkill] = useState("");
  const [primaryDescription, setPrimaryDescription] = useState("");

  // حالة الخطوة 2: المهارات التي أريد تعلمها
  const [wantedSkills, setWantedSkills] = useState([]);

  // دالة فحص وجود التوكن
  const hasValidToken = () => {
    const storeToken =
      useAuthStore.getState()?.accessToken || useAuthStore.getState()?.token;
    return Boolean(
      storeToken ||
        localStorage.getItem("token") ||
        sessionStorage.getItem("token") ||
        localStorage.getItem("accessToken")
    );
  };

  // استرجاع اختيارات الخطوة 1 إذا عاد المستخدم بعد تسجيل الدخول
  useEffect(() => {
    try {
      const savedDraft = sessionStorage.getItem(DRAFT_KEY);
      if (savedDraft) {
        const parsed = JSON.parse(savedDraft);
        if (parsed.offeredSkills?.length) {
          setOfferedSkills(parsed.offeredSkills);
          setPrimarySkill(parsed.primarySkill || "");
          setPrimaryDescription(parsed.primaryDescription || "");
          if (hasValidToken()) {
            setCurrentStep(2);
          }
        }
        sessionStorage.removeItem(DRAFT_KEY);
      }
    } catch {
      // تجاهل أي خطأ في القراءة
    }
  }, []);

  // فحص التوكن عند محاولة الانتقال إلى الخطوة 2 (مهارات أريد تعلمها)
  const handleProceedToStepTwo = () => {
    if (offeredSkills.length === 0) return;

    if (!hasValidToken()) {
      // حفظ اختيارات الخطوة 1 مؤقتاً قبل التوجيه لصفحة تسجيل الدخول
      sessionStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({ offeredSkills, primarySkill, primaryDescription })
      );
      navigate("/login", { state: { from: location } });
      return;
    }

    setCurrentStep(2);
  };

  const handleToggleOfferedSkill = (skillObj) => {
    setOfferedSkills((prev) => {
      const exists = prev.some((s) => s.skillName === skillObj.skillName);
      if (exists) {
        const updated = prev.filter((s) => s.skillName !== skillObj.skillName);
        if (primarySkill === skillObj.skillName) {
          setPrimarySkill(updated[0]?.skillName || "");
        }
        return updated;
      } else {
        if (prev.length === 0) {
          setPrimarySkill(skillObj.skillName);
        }
        return [...prev, skillObj];
      }
    });
  };

  const handleToggleWantedSkill = (skillObj) => {
    setWantedSkills((prev) => {
      const exists = prev.some((s) => s.skillName === skillObj.skillName);
      return exists
        ? prev.filter((s) => s.skillName !== skillObj.skillName)
        : [...prev, skillObj];
    });
  };

  const handleFinish = async () => {
    await saveMutation.mutateAsync({
      offeredSkills,
      primarySkill,
      primaryDescription,
      wantedSkills,
    });
  navigate("/dashboard");
  };

  if (isLoading) {
    return (
      <main
        dir="rtl"
        className="py-section-y bg-bg-neutral min-h-screen flex items-center justify-center"
      >
        <BrandLoader className="font-sans text-sm text-text-secondary">
          جاري تحميل التصنيفات والمهارات...
        </BrandLoader>
      </main>
    );
  }

  return (
    <main dir="rtl" className="py-10 bg-surface-elevated min-h-screen">
      <div className="skillink-container flex flex-col gap-8">
        {/* شريط مؤشر الخطوتين في الأعلى */}
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          {/* الخطوة 1 */}
          <button
            type="button"
            onClick={() => setCurrentStep(1)}
            className="inline-flex items-center gap-2 cursor-pointer"
          >
            <span
              className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                currentStep === 1
                  ? "bg-primary-blue text-white"
                  : "bg-secondary-blue/25 text-primary-blue"
              }`}
            >
              {currentStep > 1 ? <Check className="w-3.5 h-3.5" /> : "1"}
            </span>
            <span
              className={`font-sans text-xs sm:text-sm font-bold ${
                currentStep === 1 ? "text-primary-blue" : "text-text-muted"
              }`}
            >
              مهاراتي التي أقدمها
            </span>
          </button>

          {/* الخط الفاصل */}
          <span className="w-12 sm:w-20 h-[1.5px] bg-border-subtle" />

          {/* الخطوة 2 */}
          <button
            type="button"
            disabled={offeredSkills.length === 0}
            onClick={handleProceedToStepTwo}
            className="inline-flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
          >
            <span
              className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                currentStep === 2
                  ? "bg-primary-blue text-white"
                  : "bg-surface text-text-muted border border-border-subtle"
              }`}
            >
              2
            </span>
            <span
              className={`font-sans text-xs sm:text-sm font-bold ${
                currentStep === 2 ? "text-primary-blue" : "text-text-muted"
              }`}
            >
              مهارات أريد تعلمها
            </span>
          </button>
        </div>

        {/* عرض محتوى الخطوة النشطة */}
        {currentStep === 1 ? (
          <StepOneOfferedSkills
            categories={categories}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            offeredSkills={offeredSkills}
            onToggleSkill={handleToggleOfferedSkill}
            primarySkill={primarySkill}
            onSelectPrimary={setPrimarySkill}
            primaryDescription={primaryDescription}
            setPrimaryDescription={setPrimaryDescription}
            onNextStep={handleProceedToStepTwo}
          />
        ) : (
          <StepTwoWantedSkills
            categories={categories}
            wantedSkills={wantedSkills}
            onToggleWantedSkill={handleToggleWantedSkill}
            onPrevStep={() => setCurrentStep(1)}
            onFinish={handleFinish}
            isSaving={saveMutation.isPending}
          />
        )}
      </div>
    </main>
  );
}
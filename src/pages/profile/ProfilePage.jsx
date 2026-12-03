import { useState, useEffect } from "react";
import { Pencil } from "lucide-react";
import Button from "../../components/ui/Button";
import { useMyProfile, useUpdateProfile, useUploadAvatar } from "../../hooks/user/useProfile";
import ProfileHeaderCard from "./components/ProfileHeaderCard";
import BadgesSidebarCard from "./components/BadgesSidebarCard";
import OfferedSkillsSection from "./components/OfferedSkillsSection";
import WantedSkillsSection from "./components/WantedSkillsSection";
import ReviewsSection from "./components/ReviewsSection";
import ConfirmSaveModal from "./components/ConfirmSaveModal";

export default function ProfilePage({ initialEditMode = false }) {
  const { data: apiProfile, isLoading } = useMyProfile();
  const updateProfileMutation = useUpdateProfile();
  const uploadAvatarMutation = useUploadAvatar();

  const [isEditing, setIsEditing] = useState(initialEditMode);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    location: "",
    weeklyHours: "",
    phone: "",
  });

  const [offeredSkills, setOfferedSkills] = useState([
    {
      id: 1,
      title: "تعليم الإنجليزية",
      description: "محادثة وقواعد للمبتدئين والمتوسطين",
      isPrimary: true,
    },
    {
      id: 2,
      title: "الطبخ المنزلي",
      description: "أطباق يومية وصحية",
      isPrimary: false,
    },
    {
      id: 3,
      title: "الخياطة الأساسية",
      description: "تعديل الملابس والغرز الأساسية",
      isPrimary: false,
    },
  ]);

  const [wantedSkills, setWantedSkills] = useState(["الهوية البصرية", "العزف على العود", "الفرنسية"]);

  useEffect(() => {
    if (!apiProfile) return;

    setFormData({
      name: apiProfile.name || "ريم العلي",
      bio:
        apiProfile.bio || "أعلّم الإنجليزية منذ سنوات وأحب الطبخ. أبحث عن من يساعدني في هويتي البصرية ويعلمني العود.",
      location: apiProfile.location || "الرياض",
      weeklyHours: apiProfile.weeklyHours || "5 ساعات",
      phone: apiProfile.phone || "+966 5X XXX XXXX",
    });

    if (Array.isArray(apiProfile.skills) && apiProfile.skills.length > 0) {
      const offers = apiProfile.skills
        .filter((s) => s.kind === "OFFER")
        .map((s) => ({
          id: s.id,
          title: s.skill?.name || s.name || "مهارة",
          description: s.description || "",
          isPrimary: Boolean(s.isPrimary),
        }));
      const wants = apiProfile.skills.filter((s) => s.kind === "WANT").map((s) => s.skill?.name || s.name || "مهارة");

      if (offers.length > 0) setOfferedSkills(offers);
      if (wants.length > 0) setWantedSkills(wants);
    }
  }, [apiProfile]);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleConfirmSave = async () => {
    try {
      await updateProfileMutation.mutateAsync({
        name: formData.name,
        bio: formData.bio,
        location: formData.location,
        phone: formData.phone,
      });
    } catch {
      // إغلاق وضع التحرير والإبقاء على التعديلات المعروضة
    } finally {
      setIsConfirmModalOpen(false);
      setIsEditing(false);
    }
  };

  if (isLoading) {
    return (
      <main dir="rtl" className="py-12 bg-bg-neutral min-h-screen flex items-center justify-center">
        <p className="font-sans text-sm text-text-secondary">جاري تحميل الملف الشخصي...</p>
      </main>
    );
  }

  return (
    <main dir="rtl" className="bg-bg-neutral min-h-screen pb-14">
      {isEditing && (
        <div className="w-full bg-[#FEF8E6] border-b border-[#F5E6B8] py-2.5 px-4 text-center">
          <p className="font-sans text-xs font-bold text-primary-blue m-0 inline-flex items-center justify-center gap-1.5">
            <Pencil className="w-3.5 h-3.5 text-golden-yellow" />
            <span>أنت في وضع التحرير. لن تُحفظ تغييراتك حتى تضغط «حفظ التغييرات».</span>
          </p>
        </div>
      )}

      <div className="skillink-container pt-6 flex flex-col gap-6">
        <nav aria-label="مسار الصفحة" className="font-sans text-xs text-text-muted">
          <span>حسابي</span>
          <span className="mx-1.5">‹</span>
          <span className="font-bold text-primary-blue">ملفي الشخصي</span>
        </nav>

        <ProfileHeaderCard
          profile={apiProfile}
          isEditing={isEditing}
          formData={formData}
          onChangeField={handleFieldChange}
          onEnterEdit={() => setIsEditing(true)}
          onAvatarChange={(file) => uploadAvatarMutation.mutate(file)}
          isUploadingAvatar={uploadAvatarMutation.isPending}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <OfferedSkillsSection
              skills={offeredSkills}
              isEditing={isEditing}
              onAddSkill={(skill) => setOfferedSkills((prev) => [...prev, skill])}
              onDeleteSkill={(idx) => setOfferedSkills((prev) => prev.filter((_, i) => i !== idx))}
              onEditSkill={(idx, updated) =>
                setOfferedSkills((prev) => prev.map((item, i) => (i === idx ? updated : item)))
              }
            />

            <WantedSkillsSection
              wantedSkills={wantedSkills}
              isEditing={isEditing}
              onAddWanted={(name) => setWantedSkills((prev) => (prev.includes(name) ? prev : [...prev, name]))}
              onRemoveWanted={(idx) => setWantedSkills((prev) => prev.filter((_, i) => i !== idx))}
            />
            <ReviewsSection
              userId={apiProfile?.id}
              ratingAverage={apiProfile?.ratingAverage ?? 0}
              ratingCount={apiProfile?.ratingCount ?? 0}
            />
          </div>

          <div className="lg:col-span-4">
            <BadgesSidebarCard profile={apiProfile} />
          </div>
        </div>

        {/* شريط أزرار الحفظ والإلغاء باستدعاء Button */}
        {isEditing && (
          <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4">
            <span className="font-sans text-xs text-text-muted">آخر حفظ قبل يومين</span>

            <div className="flex items-center gap-3">
              <Button
                size="md"
                onClick={() => setIsEditing(false)}
                className="!rounded-xl border border-border-strong !bg-surface-elevated !text-primary-blue hover:!bg-surface shadow-2xs"
              >
                إلغاء
              </Button>

              <Button
                size="md"
                onClick={() => setIsConfirmModalOpen(true)}
                className="!rounded-xl !bg-primary-blue !text-white hover:opacity-90 shadow-xs"
              >
                حفظ التغييرات
              </Button>
            </div>
          </div>
        )}
      </div>

      <ConfirmSaveModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={handleConfirmSave}
        offeredSkills={offeredSkills}
        isSaving={updateProfileMutation.isPending}
      />
    </main>
  );
}

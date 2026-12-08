import { useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Pencil } from "lucide-react";
import { api } from "../../api/axios";
import Button from "../../components/ui/Button";
import { useMyProfile, useUpdateProfile, useUploadAvatar } from "../../hooks/user/useProfile";
import { useMySkills, useSkillMutations } from "../../hooks/skills/useSkills";
import ProfileHeaderCard from "./components/ProfileHeaderCard";
import BadgesSidebarCard from "./components/BadgesSidebarCard";
import OfferedSkillsSection from "./components/OfferedSkillsSection";
import WantedSkillsSection from "./components/WantedSkillsSection";
import ReviewsSection from "./components/ReviewsSection";
import ConfirmSaveModal from "./components/ConfirmSaveModal";

export default function ProfilePage({ initialEditMode = false }) {
  const { data: apiProfile, isLoading: isProfileLoading } = useMyProfile();
  const { data: apiSkills = [], isLoading: isSkillsLoading } = useMySkills();

  const { data: agreementsList = [] } = useQuery({
    queryKey: ["my-agreements"],
    queryFn: async () => {
      const { data } = await api.get("/agreements");
      return data?.data?.items || data?.data || [];
    },
  });

  const { data: ratingsData } = useQuery({
    queryKey: ["user-ratings", apiProfile?.id],
    enabled: Boolean(apiProfile?.id),
    queryFn: async () => {
      const { data } = await api.get(`/ratings/user/${apiProfile.id}`);
      return data?.data || {};
    },
  });

  const updateProfileMutation = useUpdateProfile();
  const uploadAvatarMutation = useUploadAvatar();
  const { addSkillMutation, editSkillMutation, removeSkillMutation } = useSkillMutations();

  const [isEditing, setIsEditing] = useState(initialEditMode);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [avatarError, setAvatarError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    location: "",
    phone: "",
    weeklyHours: "",
  });

  const completedAgreements = useMemo(
    () => (Array.isArray(agreementsList) ? agreementsList : []).filter((a) => a.status === "COMPLETED"),
    [agreementsList],
  );

  const completedSwapsCount = completedAgreements.length;

  const hoursProvidedCount = useMemo(
    () =>
      completedAgreements
        .filter((a) => a.providerId === apiProfile?.id)
        .reduce((sum, a) => sum + Number(a.hours || 0), 0),
    [completedAgreements, apiProfile?.id],
  );

  const averageRatingValue = useMemo(() => {
    if (ratingsData?.average != null) return Number(ratingsData.average);
    const items = ratingsData?.items || ratingsData?.ratings || [];
    if (!Array.isArray(items) || items.length === 0) return 0;
    const total = items.reduce((sum, r) => sum + Number(r.stars || r.rating || 0), 0);
    return total / items.length;
  }, [ratingsData]);

  const ratingsCountValue = useMemo(() => {
    if (ratingsData?.meta?.total != null) return Number(ratingsData.meta.total);
    const items = ratingsData?.items || ratingsData?.ratings || [];
    return Array.isArray(items) ? items.length : 0;
  }, [ratingsData]);

  const offeredSkills = useMemo(() => {
    return apiSkills
      .filter((s) => s.kind === "OFFER")
      .map((s) => ({
        id: s.id,
        title: s.category?.name || s.name || "مهارة",
        description: s.description || "",
        isPrimary: Boolean(s.isPrimary),
        categoryId: s.categoryId || s.category?.id,
      }));
  }, [apiSkills]);

  const wantedSkills = useMemo(() => {
    return apiSkills
      .filter((s) => s.kind === "WANT")
      .map((s) => ({
        id: s.id,
        name: s.description || s.category?.name || "مهارة",
        categoryId: s.categoryId || s.category?.id,
      }));
  }, [apiSkills]);

  const primaryBio = useMemo(() => {
    const primary = offeredSkills.find((s) => s.isPrimary) || offeredSkills[0];
    return apiProfile?.bio || primary?.description || "";
  }, [apiProfile, offeredSkills]);

  useEffect(() => {
    if (!apiProfile) return;
    setFormData({
      name: apiProfile.name || "",
      bio: primaryBio,
      location: apiProfile.location || "",
      phone: apiProfile.phone || "",
      weeklyHours: apiProfile.weeklyHours || "",
    });
  }, [apiProfile, primaryBio]);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAvatarUpload = (file, onRollback) => {
    setAvatarError("");
    uploadAvatarMutation.mutate(file, {
      onError: (err) => {
        const msg = err?.response?.data?.message || "تعذر رفع الصورة. تأكد أن حجمها أقل من 5MB وبصيغة JPG أو PNG.";
        setAvatarError(Array.isArray(msg) ? msg[0] : msg);
        if (onRollback) onRollback();
      },
    });
  };

  const handleConfirmSave = async () => {
    try {
      const payload = {
        name: formData.name.trim(),
      };

      if (formData.location.trim()) {
        payload.location = formData.location.trim();
      }

      if (formData.phone.trim() && formData.phone.trim() !== (apiProfile?.phone || "")) {
        payload.phone = formData.phone.trim();
      }

      await updateProfileMutation.mutateAsync(payload);

      const primarySkill = offeredSkills.find((s) => s.isPrimary) || offeredSkills[0];
      if (primarySkill && formData.bio !== primarySkill.description) {
        await editSkillMutation.mutateAsync({
          id: primarySkill.id,
          description: formData.bio.trim(),
        });
      }
    } catch (error) {
      console.error("فشل تحديث الملف الشخصي:", error?.response?.data || error);
    } finally {
      setIsConfirmModalOpen(false);
      setIsEditing(false);
    }
  };

  const handleAddOfferedSkill = async (skill) => {
    await addSkillMutation.mutateAsync({
      categoryId: skill.categoryId || 1,
      kind: "OFFER",
      description: skill.description ? `${skill.title} - ${skill.description}` : skill.title,
      isPrimary: offeredSkills.length === 0,
    });
  };

  const handleEditOfferedSkill = async (idx, updated) => {
    const target = offeredSkills[idx];
    if (!target?.id) return;
    await editSkillMutation.mutateAsync({
      id: target.id,
      description: updated.description || updated.title,
    });
  };

  const handleDeleteOfferedSkill = async (idx) => {
    const target = offeredSkills[idx];
    if (!target?.id) return;
    await removeSkillMutation.mutateAsync(target.id);
  };

  const handleAddWantedSkill = async (skillName) => {
    await addSkillMutation.mutateAsync({
      categoryId: 1,
      kind: "WANT",
      description: skillName,
    });
  };

  const handleRemoveWantedSkill = async (idx) => {
    const target = wantedSkills[idx];
    if (!target?.id) return;
    await removeSkillMutation.mutateAsync(target.id);
  };

  if (isProfileLoading || isSkillsLoading) {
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
          completedSwaps={completedSwapsCount}
          isEditing={isEditing}
          formData={formData}
          onChangeField={handleFieldChange}
          onEnterEdit={() => {
            setAvatarError("");
            setIsEditing(true);
          }}
          onAvatarChange={handleAvatarUpload}
          isUploadingAvatar={uploadAvatarMutation.isPending}
          avatarError={avatarError}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <OfferedSkillsSection
              skills={offeredSkills}
              isEditing={isEditing}
              onAddSkill={handleAddOfferedSkill}
              onDeleteSkill={handleDeleteOfferedSkill}
              onEditSkill={handleEditOfferedSkill}
            />

            <WantedSkillsSection
              wantedSkills={wantedSkills.map((w) => w.name)}
              isEditing={isEditing}
              onAddWanted={handleAddWantedSkill}
              onRemoveWanted={handleRemoveWantedSkill}
            />

            <ReviewsSection
              userId={apiProfile?.id}
              ratingAverage={averageRatingValue || apiProfile?.ratingAverage || 0}
              ratingCount={ratingsCountValue || apiProfile?.ratingCount || 0}
            />
          </div>

          <div className="lg:col-span-4">
            <BadgesSidebarCard
              profile={apiProfile}
              completedSwaps={completedSwapsCount}
              hoursProvided={hoursProvidedCount}
              averageRating={averageRatingValue}
            />
          </div>
        </div>

        {isEditing && (
          <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-end gap-3">
            <Button
              size="md"
              onClick={() => {
                setAvatarError("");
                setIsEditing(false);
              }}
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
        )}
      </div>

      <ConfirmSaveModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={handleConfirmSave}
        offeredSkills={offeredSkills}
        isSaving={updateProfileMutation.isPending || editSkillMutation.isPending}
      />
    </main>
  );
}

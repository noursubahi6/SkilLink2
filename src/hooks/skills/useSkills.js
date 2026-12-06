import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMySkills } from "../../api/skills/getSkills";
import { createSkill } from "../../api/skills/createSkill";
import { updateSkill, deleteSkill } from "../../api/skills/skillsActions";

export function useMySkills() {
  return useQuery({
    queryKey: ["my-skills"],
    queryFn: getMySkills,
  });
}

// ترجمة أخطاء السيرفر (خاصة 409 لتكرار المهارة و 400 للبيانات) إلى رسائل عربية واضحة
const getSkillErrorMessage = (error) => {
  const status = error?.response?.status;
  const serverMsg = error?.response?.data?.message;

  if (status === 409) {
    return "لقد أضفت هذه المهارة مسبقاً إلى ملفك الشخصي.";
  }
  if (status === 400) {
    return Array.isArray(serverMsg)
      ? serverMsg.join("، ")
      : serverMsg || "البيانات المدخلة غير صحيحة، يرجى التحقق منها.";
  }
  return serverMsg || "حدث خطأ أثناء حفظ المهارة، يرجى المحاولة مرة أخرى.";
};

export function useSkillMutations() {
  const queryClient = useQueryClient();

  const invalidateSkills = () => {
    queryClient.invalidateQueries({ queryKey: ["my-skills"] });
    queryClient.invalidateQueries({ queryKey: ["my-profile"] });
  };

  const addSkillMutation = useMutation({
    mutationFn: createSkill,
    onSuccess: invalidateSkills,
    onError: (error) => {
      error.friendlyMessage = getSkillErrorMessage(error);
    },
  });

  const editSkillMutation = useMutation({
    mutationFn: updateSkill,
    onSuccess: invalidateSkills,
    onError: (error) => {
      error.friendlyMessage = getSkillErrorMessage(error);
    },
  });

  const removeSkillMutation = useMutation({
    mutationFn: deleteSkill,
    onSuccess: invalidateSkills,
    onError: (error) => {
      error.friendlyMessage = getSkillErrorMessage(error);
    },
  });

  return {
    addSkillMutation,
    editSkillMutation,
    removeSkillMutation,
  };
}

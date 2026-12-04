import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMySkills } from "../../api/skills/getSkills";
import { createSkill } from "../../api/skills/createSkill";
import { updateSkill, deleteSkill } from "../../api/skills/skillsActions";

export function useSkillMutations() {
  const queryClient = useQueryClient();

  const invalidateSkills = () => {
    queryClient.invalidateQueries({ queryKey: ["my-skills"] });
    queryClient.invalidateQueries({ queryKey: ["my-profile"] });
  };

  const addSkillMutation = useMutation({
    mutationFn: createSkill,
    onSuccess: invalidateSkills,
  });

  const editSkillMutation = useMutation({
    mutationFn: updateSkill,
    onSuccess: invalidateSkills,
  });

  const removeSkillMutation = useMutation({
    mutationFn: deleteSkill,
    onSuccess: invalidateSkills,
  });

  return {
    addSkillMutation,
    editSkillMutation,
    removeSkillMutation,
  };
}
import { getCategories } from "../../api/skills/skillsApi";

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
}

export function useMySkills() {
  return useQuery({
    queryKey: ["my-skills"],
    queryFn: getMySkills,
  });
}

// حفظ مجموعة مهارات دفعة واحدة (سواء OFFER بالخطوة 1 أو WANT بالخطوة 2)
export function useSaveSkillsBatch() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (skillsPayloads) => {
      // إرسال المهارات بالتسلسل لضمان ترتيب الحفظ في الباك إند
      const results = [];
      for (const payload of skillsPayloads) {
        const res = await createSkill(payload);
        results.push(res);
      }
      return results;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-skills"] });
      queryClient.invalidateQueries({ queryKey: ["my-profile"] });
      queryClient.invalidateQueries({ queryKey: ["my-hours"] });
    },
  });
}
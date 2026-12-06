import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCategoriesWithSkills } from "../../api/skills/getCategories";
import { createSkill } from "../../api/skills/createSkill";

export function useCategoriesWithSkills() {
  return useQuery({
    queryKey: ["categories-with-skills"],
    queryFn: getCategoriesWithSkills,
  });
}

export function useSaveOnboardingSkills() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ offeredSkills, primarySkill, primaryDescription, wantedSkills }) => {
      const requests = [];

      // 1. إرسال المهارات التي يقدمها العضو (OFFER) بدون isPrimary
      offeredSkills.forEach((item) => {
        const isPrimary = item.skillName === primarySkill;
        requests.push(
          createSkill({
            categoryId: Number(item.categoryId),
            kind: "OFFER",
            description: isPrimary && primaryDescription ? `${item.skillName} - ${primaryDescription}` : item.skillName,
          }),
        );
      });

      // 2. إرسال المهارات التي يريد تعلمها (WANT)
      wantedSkills.forEach((item) => {
        requests.push(
          createSkill({
            categoryId: Number(item.categoryId),
            kind: "WANT",
            description: item.skillName,
          }),
        );
      });

      return Promise.allSettled(requests);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-skills"] });
      queryClient.invalidateQueries({ queryKey: ["my-profile"] });
    },
  });
}

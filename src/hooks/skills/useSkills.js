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
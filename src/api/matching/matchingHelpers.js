import { api } from "../axios";

export const enrichMembersWithDetails = async (items) => {
  return Promise.all(
    items.map(async (item) => {
      const baseUser = item.user || item;
      const userId =
        baseUser.id || item.userId || item.partnerId || item.matchedUserId;

      if (!userId) return item;

      let fullUser = baseUser;
      let userSkills = Array.isArray(baseUser.skills)
        ? baseUser.skills
        : Array.isArray(item.skills)
        ? item.skills
        : [];

      const hasOffer =
        item.offeredSkill ||
        item.offerSkill ||
        userSkills.some((s) => s.kind === "OFFER");
      const hasWant =
        item.wantedSkill ||
        item.wantSkill ||
        userSkills.some((s) => s.kind === "WANT");

      if (!baseUser.name || (!hasOffer && !hasWant)) {
        try {
          const userRes = await api.get(`/users/${userId}`);
          const fetchedUser = userRes.data?.data || userRes.data;
          if (fetchedUser) {
            fullUser = { ...baseUser, ...fetchedUser };
            if (Array.isArray(fetchedUser.skills) && fetchedUser.skills.length) {
              userSkills = fetchedUser.skills;
            }
          }
        } catch {
          // ignore
        }
      }

      if (userSkills.length === 0 && !hasOffer && !hasWant) {
        try {
          const skillsRes = await api.get(`/skills/user/${userId}`);
          const fetchedSkills =
            skillsRes.data?.data?.items ||
            skillsRes.data?.data ||
            skillsRes.data ||
            [];
          if (Array.isArray(fetchedSkills)) {
            userSkills = fetchedSkills;
          }
        } catch {
          // ignore
        }
      }

      const offerSkillObj =
        item.offeredSkill ||
        item.offerSkill ||
        userSkills.find((s) => s.kind === "OFFER");
      const wantSkillObj =
        item.wantedSkill ||
        item.wantSkill ||
        userSkills.find((s) => s.kind === "WANT");

      return {
        ...item,
        user: {
          ...fullUser,
          id: userId,
          skills: userSkills,
        },
        offeredSkill: offerSkillObj || item.offeredSkill,
        wantedSkill: wantSkillObj || item.wantedSkill,
      };
    })
  );
};
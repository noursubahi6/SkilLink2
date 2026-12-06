  import { api } from "../axios";

  export const getMySkills = async () => {
    const { data } = await api.get("/skills/me");
    return data?.data || [];
  };
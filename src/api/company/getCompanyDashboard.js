import { api } from "../axios";

export async function getCompanyDashboard() {
  const { data } = await api.get("/companies/me");
  return data?.data ?? data;
}
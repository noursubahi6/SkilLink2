
import { api } from "../axios";

export async function getCompanyDashboard() {
  const { data } = await api.get("/companies/me");
  return data?.data ?? data;
}

export async function addCompanyEmployee(email) {
  const { data } = await api.post("/companies/me/employees", {
    email,
  });
  return data?.data ?? data;
}

export async function removeCompanyEmployee(userId) {
  const { data } = await api.delete(
    `/companies/me/employees/${userId}`
  );
  return data?.data ?? data;
}

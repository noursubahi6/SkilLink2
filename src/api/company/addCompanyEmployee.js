import { api } from "../axios";

export async function addCompanyEmployee(email) {
  const { data } = await api.post("/companies/me/employees", {
    email,
  });
  return data?.data ?? data;
}
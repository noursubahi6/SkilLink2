import { api } from "../axios";

export const MAX_COMPANY_EMPLOYEES = 10;

export async function registerCompany(payload) {
  const { data } = await api.post("/auth/register-company", payload);
  return data;
}
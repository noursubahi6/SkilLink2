import { api } from "../axios";

export async function removeCompanyEmployee(userId) {
  const { data } = await api.delete(`/companies/me/employees/${userId}`);
  return data?.data ?? data;
}
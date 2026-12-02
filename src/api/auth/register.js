import { api } from "../axios";

export const registerUser = async (userData) => {
  const cleanPhone = String(userData.phone ?? "").replace(/\D/g, "");

  const payload = {
    name: userData.name?.trim(),
    email: userData.email?.trim(),
    phone: cleanPhone,
    password: userData.password,
    sessionPreference: userData.sessionPreference || "ONLINE",
  };

  const response = await api.post("/auth/register", payload);
  return response.data;
};
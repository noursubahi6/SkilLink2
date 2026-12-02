import { api } from "../axios";

export const loginUser = async ({ email, password }) => {
  const payload = {
    email: email?.trim(),
    password,
  };

  const response = await api.post("/auth/login", payload);
  return response.data;
};
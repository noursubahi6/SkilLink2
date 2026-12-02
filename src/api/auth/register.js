import { api } from "../axios";

export const registerUser = async (userData) => {
  const payload = {
    name: userData.name?.trim(),
    email: userData.email?.trim(),
    password: userData.password,
    ...(userData.couponCode?.trim() ? { coupon_code: userData.couponCode.trim() } : {}),
  };

  const response = await api.post("/auth/register", payload);
  return response.data;
};

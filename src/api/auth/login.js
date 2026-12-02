import { api } from "../axios";

export const loginUser = async (userData) => {
  const payload = {
    email: userData.email?.trim(),
    password: userData.password,
    ...(userData.remember !== undefined ? { remember: Boolean(userData.remember) } : {}),
    ...(userData.couponCode?.trim() ? { coupon_code: userData.couponCode.trim() } : {}),
  };

  const response = await api.post("/auth/login", payload);
  return response.data;
};
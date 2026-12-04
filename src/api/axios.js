import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

export const api = axios.create({
  baseURL: "https://skillink-backend-production.up.railway.app/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const storeToken = useAuthStore.getState()?.accessToken || useAuthStore.getState()?.token;
    const token =
      storeToken ||
      localStorage.getItem("token") ||
      sessionStorage.getItem("token") ||
      localStorage.getItem("accessToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/login") &&
      !originalRequest.url?.includes("/auth/refresh")
    ) {
      originalRequest._retry = true;

      const refreshToken = useAuthStore.getState()?.refreshToken || localStorage.getItem("refreshToken");

      if (refreshToken) {
        try {
          const { data } = await axios.post("https://skillink-backend-production.up.railway.app/api/auth/refresh", {
            refreshToken,
          });

          const newAccessToken = data?.accessToken || data?.data?.accessToken || data?.token;
          const newRefreshToken = data?.refreshToken || data?.data?.refreshToken;

          if (newAccessToken) {
            localStorage.setItem("accessToken", newAccessToken);
            if (newRefreshToken) {
              localStorage.setItem("refreshToken", newRefreshToken);
            }

            const currentUser = useAuthStore.getState()?.user;
            useAuthStore.getState().setAuth({
              user: currentUser,
              token: newAccessToken,
              refreshToken: newRefreshToken || refreshToken,
            });

            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            return api(originalRequest);
          }
        } catch (refreshError) {
          useAuthStore.getState().logout?.();
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          window.location.href = "/login";
          return Promise.reject(refreshError);
        }
      }
    }

    return Promise.reject(error);
  },
);

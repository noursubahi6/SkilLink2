
import { create } from "zustand";
import { persist } from "zustand/middleware";

const LEGACY_KEYS = [
  "accessToken",
  "refreshToken",
  "skillink_user",
  "token",
];

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,

      setAuth: ({ user, token, accessToken, refreshToken }) => {
        const finalToken = token || accessToken;

        if (finalToken) {
          localStorage.setItem("skillink_token", finalToken);
        }

        if (refreshToken) {
          localStorage.setItem("refreshToken", refreshToken);
        }

        set({
          user,
          token: finalToken,
          refreshToken: refreshToken || null,
          isAuthenticated: Boolean(finalToken),
        });
      },

      updateUser: (user) => set({ user }),

      logout: () => {
        localStorage.removeItem("skillink_token");

        LEGACY_KEYS.forEach((key) =>
          localStorage.removeItem(key)
        );

        sessionStorage.removeItem("token");

        set({
          user: null,
          token: null,
          refreshToken: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: "skillink-auth",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export const selectIsLoggedIn = (state) => Boolean(state.token);

export const selectUserRole = (state) =>
  String(state.user?.role || "").toUpperCase();

export const selectIsCompany = (state) =>
  selectIsLoggedIn(state) &&
  selectUserRole(state) === "COMPANY";

export const selectIsCustomer = (state) =>
  selectIsLoggedIn(state) &&
  selectUserRole(state) === "USER";

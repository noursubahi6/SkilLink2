import { create } from "zustand";
import { persist } from "zustand/middleware";

// مفاتيح قديمة لازم تنمسح عند الخروج حتى ما يضل token قديم
const LEGACY_KEYS = ["accessToken", "refreshToken", "skillink_user", "token"];

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      setAuth: ({ user, token, accessToken }) => {
        const finalToken = token || accessToken;
        if (finalToken) {
          localStorage.setItem("skillink_token", finalToken);
        }
        set({
          user,
          token: finalToken,
          isAuthenticated: Boolean(finalToken),
        });
      },

      logout: () => {
        localStorage.removeItem("skillink_token");
        LEGACY_KEYS.forEach((key) => localStorage.removeItem(key));
        sessionStorage.removeItem("token");
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: "skillink-auth",
    },
  ),
);

// مصدر واحد لمعرفة هل المستخدم مسجّل دخول (يستخدمه الهيدر و ProtectedRoute)
export const selectIsLoggedIn = (state) => Boolean(state.token);

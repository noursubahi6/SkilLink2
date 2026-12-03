import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null, // أو accessToken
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
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: "skillink-auth",
    }
  )
);
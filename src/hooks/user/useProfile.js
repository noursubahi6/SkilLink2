import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMyProfile } from "../../api/user/getMyProfile";
import { updateMyProfile } from "../../api/user/updateMyProfile";
import { uploadMyAvatar } from "../../api/user/uploadMyAvatar";
import { useAuthStore } from "../../store/useAuthStore";

export function useMyProfile() {
  return useQuery({
    queryKey: ["my-profile"],
    queryFn: getMyProfile,
    retry: 1,
  });
  
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateMyProfile,
    onSuccess: (updatedUser) => {
      queryClient.invalidateQueries({ queryKey: ["my-profile"] });
      if (updatedUser) {
        localStorage.setItem("user", JSON.stringify(updatedUser));
        const store = useAuthStore.getState();
        if (typeof store.setUser === "function") store.setUser(updatedUser);
      }
    },
  });
}

export function useUploadAvatar() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadMyAvatar,
    onSuccess: async (result) => {
      await queryClient.invalidateQueries({ queryKey: ["my-profile"] });

      const newAvatarUrl = typeof result === "string" ? result : result?.avatarUrl;
      if (newAvatarUrl) {
        const currentUser = JSON.parse(localStorage.getItem("user") || "null");
        if (currentUser) {
          const updatedUser = { ...currentUser, avatarUrl: newAvatarUrl };
          localStorage.setItem("user", JSON.stringify(updatedUser));
          const store = useAuthStore.getState();
          if (typeof store.setUser === "function") store.setUser(updatedUser);
        }
      }
    },
  });
}

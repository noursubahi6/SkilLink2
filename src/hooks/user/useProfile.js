import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getMyProfile,
  updateMyProfile,
  uploadMyAvatar,
} from "../../api/user/profileApi";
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
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-profile"] });
    },
  });
}
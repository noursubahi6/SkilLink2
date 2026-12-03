import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getUserRatings, createRating } from "../../api/ratings/ratingsApi";

export function useUserRatings(userId) {
  return useQuery({
    queryKey: ["user-ratings", userId],
    queryFn: () => getUserRatings(userId),
    enabled: Boolean(userId),
    retry: 1,
  });
}

export function useCreateRating() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createRating,
    onSuccess: () => {
      // تحديث التقييمات وبيانات البروفايل والاتفاقيات تلقائياً بعد الإرسال
      queryClient.invalidateQueries({ queryKey: ["user-ratings"] });
      queryClient.invalidateQueries({ queryKey: ["my-profile"] });
      queryClient.invalidateQueries({ queryKey: ["my-swaps"] });
    },
  });
}
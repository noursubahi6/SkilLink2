import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getUserRatings } from "../../api/ratings/getUserRatings";
import { createRating } from "../../api/ratings/createRating";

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
      queryClient.invalidateQueries({ queryKey: ["user-ratings"] });
      queryClient.invalidateQueries({ queryKey: ["public-user"] });
      queryClient.invalidateQueries({ queryKey: ["agreement-detail"] });
      queryClient.invalidateQueries({ queryKey: ["my-profile"] });
      queryClient.invalidateQueries({ queryKey: ["my-swaps"] });
    },
  });
}

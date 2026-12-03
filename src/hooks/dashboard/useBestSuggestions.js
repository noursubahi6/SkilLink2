import { useQuery } from "@tanstack/react-query";
import { getBestSuggestions } from "../../api/dashboard/getBestSuggestions";

export function useBestSuggestions(page = 1, limit = 3) {
  return useQuery({
    queryKey: ["best-matches", page, limit],
    queryFn: () => getBestSuggestions(page, limit),
    retry: 1,
  });
}
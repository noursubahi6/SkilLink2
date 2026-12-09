import { useQuery } from "@tanstack/react-query";
import { getMutualMatches } from "../../api/matching/getMutualMatches";
import { searchPartnersByCategory } from "../../api/matching/searchPartnersByCategory";

export function useMutualMatches({ page = 1, limit = 10, sessionType } = {}) {
  return useQuery({
    queryKey: ["mutual-matches", { page, limit, sessionType }],
    queryFn: () => getMutualMatches({ page, limit, sessionType }),
  });
}

export function useCategoryPartners({ categoryId, page = 1, limit = 12, sessionType } = {}) {
  return useQuery({
    queryKey: ["search-partners", { categoryId, page, limit, sessionType }],
    queryFn: () => searchPartnersByCategory({ categoryId, page, limit, sessionType }),
    enabled: Boolean(categoryId),
  });
}

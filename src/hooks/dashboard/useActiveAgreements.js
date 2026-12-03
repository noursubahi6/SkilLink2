import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getActiveAgreements } from "../../api/dashboard/getActiveAgreements";
import { api } from "../../api/axios";

export function useActiveAgreements(page = 1, limit = 5) {
  return useQuery({
    queryKey: ["my-agreements", page, limit],
    queryFn: () => getActiveAgreements(page, limit),
    retry: 1,
  });
}

export function useConfirmAgreement() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (agreementId) => {
      const { data } = await api.post(`/agreements/${agreementId}/confirm`);
      return data?.data || data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-agreements"] });
      queryClient.invalidateQueries({ queryKey: ["my-hours"] });
    },
  });
}
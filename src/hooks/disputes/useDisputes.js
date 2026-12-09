import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getDisputeDetails } from "../../api/disputes/getDisputeDetails";
import { createDispute } from "../../api/disputes/createDispute";
import { replyToDispute } from "../../api/disputes/replyToDispute";

export function useDisputeDetails({ disputeId, agreementId }) {
  return useQuery({
    queryKey: ["dispute-detail", disputeId || null, agreementId || null],
    queryFn: () => getDisputeDetails({ disputeId, agreementId }),
    enabled: Boolean(disputeId || agreementId),
  });
}

export function useCreateDispute() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createDispute,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dispute-detail"] });
      queryClient.invalidateQueries({ queryKey: ["agreement-detail"] });
      queryClient.invalidateQueries({ queryKey: ["agreements"] });
    },
  });
}

export function useReplyToDispute() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: replyToDispute,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dispute-detail"] });
    },
  });
}

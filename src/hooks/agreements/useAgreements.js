import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAgreements } from "../../api/agreements/getAgreements";
import { getAgreementById } from "../../api/agreements/getAgreementById";
import { deliverAgreement } from "../../api/agreements/deliverAgreement";
import { confirmAgreement } from "../../api/agreements/confirmAgreement";
import { cancelAgreement } from "../../api/agreements/cancelAgreement";

export function useAgreementsList() {
  return useQuery({
    queryKey: ["agreements-list"],
    queryFn: () => getAgreements(),
  });
}

export function useAgreementDetail(agreementId) {
  return useQuery({
    queryKey: ["agreement-detail", agreementId],
    enabled: Boolean(agreementId),
    queryFn: () => getAgreementById(agreementId),
    retry: false,
  });
}

export function useAgreementActions(agreementId) {
  const queryClient = useQueryClient();
  const resolvedId = typeof agreementId === "object" ? (agreementId?.id ?? agreementId?.agreementId) : agreementId;

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["agreements-list"] });
    if (resolvedId) {
      queryClient.invalidateQueries({
        queryKey: ["agreement-detail", String(resolvedId)],
      });
      queryClient.invalidateQueries({
        queryKey: ["agreement-detail", resolvedId],
      });
    }
    queryClient.invalidateQueries({ queryKey: ["my-hours"] });
  };

  const deliverMutation = useMutation({
    mutationFn: deliverAgreement,
    onSuccess: invalidateAll,
  });

  const confirmMutation = useMutation({
    mutationFn: confirmAgreement,
    onSuccess: invalidateAll,
  });

  const cancelMutation = useMutation({
    mutationFn: cancelAgreement,
    onSuccess: invalidateAll,
  });

  return { deliverMutation, confirmMutation, cancelMutation };
}

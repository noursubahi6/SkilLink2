import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAgreements,
  getAgreementById,
  deliverAgreement,
  confirmAgreement,
  cancelAgreement,
} from "../../api/agreements/agreementsApi";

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
  });
}

export function useAgreementActions(agreementId) {
  const queryClient = useQueryClient();

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["agreements-list"] });
    if (agreementId) {
      queryClient.invalidateQueries({ queryKey: ["agreement-detail", agreementId] });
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
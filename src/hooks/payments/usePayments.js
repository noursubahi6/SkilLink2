import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getPaymentPrices } from "../../api/payments/getPaymentPrices";
import { subscribePremium } from "../../api/payments/subscribePremium";
import { purchaseHours } from "../../api/payments/purchaseHours";
import { getMyPayments } from "../../api/payments/getMyPayments";

export function usePaymentPrices() {
  return useQuery({
    queryKey: ["payment-prices"],
    queryFn: getPaymentPrices,
  });
}

export function useMyPayments(params) {
  return useQuery({
    queryKey: ["my-payments", params],
    queryFn: () => getMyPayments(params),
  });
}

export function useSubscribePremium() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: subscribePremium,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-profile"] });
      queryClient.invalidateQueries({ queryKey: ["my-payments"] });
      queryClient.invalidateQueries({ queryKey: ["my-hours"] });
    },
  });
}

export function usePurchaseHours() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: purchaseHours,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-hours"] });
      queryClient.invalidateQueries({ queryKey: ["my-payments"] });
      queryClient.invalidateQueries({ queryKey: ["hours-transactions"] });
    },
  });
}

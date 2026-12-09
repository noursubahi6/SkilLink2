import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getReceivedRequests } from "../../api/requests/getReceivedRequests";
import { getSentRequests } from "../../api/requests/getSentRequests";
import { acceptRequest } from "../../api/requests/acceptRequest";
import { rejectRequest } from "../../api/requests/rejectRequest";
import { cancelRequest } from "../../api/requests/cancelRequest";
import { declineRequestOffer } from "../../api/requests/declineRequestOffer";
import { sendRequestOffer } from "../../api/requests/sendRequestOffer";

export function useReceivedRequests(params = { page: 1, limit: 10 }) {
  return useQuery({
    queryKey: ["requests-received", params],
    queryFn: () => getReceivedRequests(params),
  });
}

export function useSentRequests(params = { page: 1, limit: 10 }) {
  return useQuery({
    queryKey: ["requests-sent", params],
    queryFn: () => getSentRequests(params),
  });
}

export function useSendRequestOffer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: sendRequestOffer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["requests-received"] });
      queryClient.invalidateQueries({ queryKey: ["requests-sent"] });
      queryClient.invalidateQueries({ queryKey: ["agreements-list"] });
    },
  });
}

export function useRequestActions() {
  const queryClient = useQueryClient();

  const acceptMutation = useMutation({
    mutationFn: acceptRequest,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["requests-received"] }),
        queryClient.invalidateQueries({ queryKey: ["requests-sent"] }),
        queryClient.invalidateQueries({ queryKey: ["agreements-list"] }),
      ]);
    },
  });

  const rejectMutation = useMutation({
    mutationFn: rejectRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["requests-received"] });
      queryClient.invalidateQueries({ queryKey: ["requests-sent"] });
    },
  });

  const cancelMutation = useMutation({
    mutationFn: cancelRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["requests-sent"] });
      queryClient.invalidateQueries({ queryKey: ["requests-received"] });
    },
  });

  const declineOfferMutation = useMutation({
    mutationFn: declineRequestOffer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["requests-received"] });
      queryClient.invalidateQueries({ queryKey: ["requests-sent"] });
    },
  });

  return {
    acceptMutation,
    rejectMutation,
    cancelMutation,
    declineOfferMutation,
  };
}

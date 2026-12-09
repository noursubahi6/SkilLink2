import { api } from "../axios";

export const replyToDispute = async ({ disputeId, reply }) => {
  const { data } = await api.post(`/disputes/${disputeId}/reply`, {
    reply,
  });
  return data?.data || data;
};
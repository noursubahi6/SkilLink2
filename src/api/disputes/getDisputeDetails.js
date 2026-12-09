import { api } from "../axios";
import { getMyDisputes } from "./getMyDisputes";

export const getDisputeDetails = async ({ disputeId, agreementId }) => {
  if (disputeId) {
    const { data } = await api.get(`/disputes/${disputeId}`);
    return data?.data || data;
  }

  if (agreementId) {
    const list = await getMyDisputes({ page: 1, limit: 50 });
    const matched = list.find(
      (d) =>
        String(d.agreementId) === String(agreementId) ||
        String(d.agreement?.id) === String(agreementId)
    );
    if (matched) {
      const { data } = await api.get(`/disputes/${matched.id}`);
      return data?.data || data;
    }
  }

  return null;
};
import { api } from "../axios";

export const getAgreementRating = async (agreementId) => {
  if (!agreementId) return null;
  const { data } = await api.get(`/ratings/agreement/${agreementId}`);
  return data?.data || data;
};
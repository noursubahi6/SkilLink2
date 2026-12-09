import { api } from "../axios";
import { extractNumericAgreementId } from "./agreementHelpers";

export const cancelAgreement = async (agreementId) => {
  const cleanId = extractNumericAgreementId(agreementId);
  if (!cleanId) throw new Error("رقم الاتفاقية غير صالح.");
  const { data } = await api.post(`/agreements/${cleanId}/cancel`);
  return data?.data || data;
};
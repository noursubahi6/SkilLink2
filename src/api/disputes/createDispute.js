import { api } from "../axios";
import { extractNumericAgreementId } from "../agreements/agreementHelpers";

export const createDispute = async ({ agreementId, reason }) => {
  const cleanId = extractNumericAgreementId(agreementId);
  if (!cleanId) throw new Error("رقم الاتفاقية غير صالح.");
  const { data } = await api.post("/disputes", {
    agreementId: Number(cleanId),
    reason,
  });
  return data?.data || data;
};
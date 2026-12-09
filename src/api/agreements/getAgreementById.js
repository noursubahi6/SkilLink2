import { api } from "../axios";
import { extractNumericAgreementId } from "./agreementHelpers";
import { getAgreements } from "./getAgreements";

export const getAgreementById = async (agreementOrRequestId) => {
  const cleanId = extractNumericAgreementId(agreementOrRequestId);
  if (!cleanId) {
    throw new Error("رقم الاتفاقية غير صالح.");
  }

  try {
    const { data } = await api.get(`/agreements/${cleanId}`);
    return data?.data || data;
  } catch (err) {
    if (err?.response?.status === 404) {
      const list = await getAgreements();
      const matched = Array.isArray(list)
        ? list.find(
            (item) =>
              String(item?.id) === cleanId ||
              String(item?.requestId) === cleanId ||
              String(item?.request?.id) === cleanId
          )
        : null;
      if (matched) return matched;
    }
    throw err;
  }
};
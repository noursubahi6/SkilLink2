import { api } from "../axios";
import { extractNumericAgreementId } from "./agreementHelpers";

export const deliverAgreement = async (payload) => {
  const cleanId = extractNumericAgreementId(payload);
  if (!cleanId) {
    throw new Error("رقم الاتفاقية غير صالح (numeric string is expected).");
  }

  let body = null;
  if (payload instanceof FormData) {
    body = payload;
  } else if (payload && typeof payload === "object") {
    if (payload.formData instanceof FormData) {
      body = payload.formData;
    } else if (payload.file) {
      const fd = new FormData();
      fd.append("file", payload.file);
      if (payload.note) fd.append("note", String(payload.note));
      body = fd;
    }
  }

  const config =
    body instanceof FormData
      ? { headers: { "Content-Type": "multipart/form-data" } }
      : undefined;

  const { data } = await api.post(`/agreements/${cleanId}/deliver`, body, config);
  return data?.data || data;
};
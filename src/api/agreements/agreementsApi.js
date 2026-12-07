import { api } from "../axios";

const extractNumericAgreementId = (input) => {
  if (typeof input === "number" && Number.isInteger(input) && input > 0) {
    return String(input);
  }
  if (typeof input === "string") {
    const trimmed = input.trim();
    if (/^\d+$/.test(trimmed)) return trimmed;
    return "";
  }
  if (input && typeof input === "object") {
    const candidate =
      input.agreementId ??
      input.id ??
      input.agreement?.id ??
      input.data?.agreementId ??
      input.data?.id;
    return extractNumericAgreementId(candidate);
  }
  return "";
};

// جلب قائمة الاتفاقيات
export const getAgreements = async (params = {}) => {
  const { data } = await api.get("/agreements", { params });
  return data?.data?.items || data?.data || [];
};

// جلب تفاصيل اتفاقية واحدة (مع بديل البحث في القائمة إذا كان المعرّف requestId)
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

// تأكيد تسليم الخدمة (Deliver) مع دعم FormData أو الملف مباشرة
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

// تأكيد استلام الخدمة وتحويل الساعات (Confirm)
export const confirmAgreement = async (agreementId) => {
  const cleanId = extractNumericAgreementId(agreementId);
  if (!cleanId) throw new Error("رقم الاتفاقية غير صالح.");
  const { data } = await api.post(`/agreements/${cleanId}/confirm`);
  return data?.data || data;
};

// إلغاء اتفاقية نشطة
export const cancelAgreement = async (agreementId) => {
  const cleanId = extractNumericAgreementId(agreementId);
  if (!cleanId) throw new Error("رقم الاتفاقية غير صالح.");
  const { data } = await api.post(`/agreements/${cleanId}/cancel`);
  return data?.data || data;
};

// إنشاء نزاعت / اعتراض على التسليم (Disputes)
export const createDispute = async ({ agreementId, reason }) => {
  const cleanId = extractNumericAgreementId(agreementId);
  if (!cleanId) throw new Error("رقم الاتفاقية غير صالح.");
  const { data } = await api.post("/disputes", {
    agreementId: Number(cleanId),
    reason,
  });
  return data?.data || data;
};
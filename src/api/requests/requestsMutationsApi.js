import { api } from "../axios";

export const createSwapRequest = async (payload) => {
  const { data } = await api.post("/requests", payload);
  return data?.data || data;
};

// قبول العرض ينشئ اتفاقية جديدة؛ الـ API يستقبل requestId في جسم الطلب.
export const acceptRequest = async (requestId) => {
  const numericRequestId = Number(requestId);
  if (!Number.isInteger(numericRequestId) || numericRequestId <= 0) {
    throw new Error("رقم الطلب غير صالح.");
  }

  const { data } = await api.post("/agreements", {
    requestId: numericRequestId,
  });

  return data?.data ?? data;
};

// رفض الطلب الوارد.
export const rejectRequest = async (requestId) => {
  const { data } = await api.post(`/requests/${requestId}/reject`);
  return data?.data || data;
};

// إلغاء الطلب الصادر قبل قبوله.
export const cancelRequest = async (requestId) => {
  const { data } = await api.post(`/requests/${requestId}/cancel`);
  return data?.data || data;
};

// رفض العرض المقدم — يبقى كما كان في المشروع إلى أن يتم تأكيد مساره من Swagger.
export const declineRequestOffer = async (requestId) => {
  const { data } = await api.post(`/requests/${requestId}/decline-offer`);
  return data?.data || data;
};

// إرسال عرض درس أو خدمة.
export const sendRequestOffer = async ({
  requestId,
  type,
  hours,
  deliveryDays,
  lessonAt,
  sessionType,
}) => {
  const offerType = String(type || "SERVICE").toUpperCase();
  const payload = {
    type: offerType,
    hours: Number(hours),
    sessionType: sessionType === "IN_PERSON" ? "IN_PERSON" : "ONLINE",
  };

  if (offerType === "SERVICE") {
    const days = Number(deliveryDays);
    if (!Number.isInteger(days) || days < 1 || days > 90) {
      throw new Error("مدة التسليم يجب أن تكون من يوم إلى 90 يوماً.");
    }
    payload.deliveryDays = days;
  } else if (offerType === "LESSON") {
    if (!lessonAt || Number.isNaN(new Date(lessonAt).getTime())) {
      throw new Error("يرجى اختيار موعد صحيح للدرس.");
    }
    payload.lessonAt = new Date(lessonAt).toISOString();
  } else {
    throw new Error("نوع العرض غير صالح.");
  }

  const { data } = await api.post(`/requests/${requestId}/offer`, payload);
  return data?.data || data;
};

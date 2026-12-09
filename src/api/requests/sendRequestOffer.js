import { api } from "../axios";

// إرسال عرض درس أو خدمة.
export const sendRequestOffer = async ({ requestId, type, hours, deliveryDays, lessonAt, sessionType }) => {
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

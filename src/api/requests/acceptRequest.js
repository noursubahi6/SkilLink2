import { api } from "../axios";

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

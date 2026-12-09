export const extractNumericAgreementId = (input) => {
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
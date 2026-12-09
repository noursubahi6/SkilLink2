export const pickNumber = (...values) => {
  for (const val of values) {
    if (typeof val === "number" && Number.isFinite(val)) return val;
    if (typeof val === "string" && val.trim() !== "" && !Number.isNaN(Number(val))) {
      return Number(val);
    }
  }
  return 0;
};

export const formatHoursClock = (value) => {
  const num = Number(value) || 0;
  const sign = num < 0 ? "-" : "";
  const abs = Math.abs(num);
  const hours = Math.floor(abs);
  const minutes = Math.round((abs - hours) * 60);
  const adjustedHours = minutes === 60 ? hours + 1 : hours;
  const adjustedMinutes = minutes === 60 ? 0 : minutes;
  return `${sign}${String(adjustedHours).padStart(2, "0")}:${String(adjustedMinutes).padStart(2, "0")}`;
};

export const formatHoursDisplay = formatHoursClock;
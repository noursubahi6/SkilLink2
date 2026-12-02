export const loginValidationRules = {
  email: {
    required: "البريد الإلكتروني مطلوب",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "يرجى إدخال بريد إلكتروني صحيح",
    },
  },
  password: {
    required: "كلمة المرور مطلوبة",
    minLength: {
      value: 6,
      message: "كلمة المرور يجب أن تكون 6 أحرف على الأقل",
    },
  },
};
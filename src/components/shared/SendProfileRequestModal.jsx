import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { X, Check, AlertCircle } from "lucide-react";
import { api } from "../../api/axios";
import Button from "../ui/Button";

export default function SendProfileRequestModal({
  isOpen,
  onClose,
  partnerName = "العضو",
  skillId,
  offeredSkills = [],
}) {
  const queryClient = useQueryClient();

  const [description, setDescription] = useState("");
  const [selectedSkillId, setSelectedSkillId] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [touched, setTouched] = useState(false);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setDescription("");
    setIsSuccess(false);
    setTouched(false);
    setApiError("");

    if (skillId) {
      setSelectedSkillId(String(skillId));
    } else if (offeredSkills.length > 0) {
      const primary = offeredSkills.find((s) => s.isPrimary) || offeredSkills[0];
      setSelectedSkillId(String(primary.id));
    }
  }, [isOpen, skillId, offeredSkills]);

  const sendMutation = useMutation({
    mutationFn: async (payload) => {
      const { data } = await api.post("/requests", payload);
      return data?.data || data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-requests"] });
      setIsSuccess(true);
    },
    onError: (err) => {
      const msg =
        err?.response?.data?.message ||
        "تعذّر إرسال الطلب حالياً، حاول مرة أخرى.";
      setApiError(Array.isArray(msg) ? msg.join(" • ") : msg);
    },
  });

  if (!isOpen) return null;

  const trimmedLength = description.trim().length;
  const isValid = trimmedLength >= 5 && trimmedLength <= 500 && Boolean(selectedSkillId);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    setApiError("");

    if (!isValid) return;

    sendMutation.mutate({
      skillId: Number(selectedSkillId),
      description: description.trim(),
    });
  };

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      {!isSuccess ? (
        /* ================== 1. نافذة إرسال طلب تبادل ================== */
        <div className="bg-surface-elevated border border-border-subtle rounded-[20px] w-full max-w-[460px] p-6 relative shadow-xl flex flex-col gap-4">
          {/* زر الإغلاق العلوي */}
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-8 h-8 rounded-lg bg-surface text-text-muted hover:text-primary-blue flex items-center justify-center cursor-pointer self-end"
          >
            <X className="w-4 h-4" />
          </button>

          {/* العنوان والوصف */}
          <div className="-mt-4">
            <h3 className="font-heading text-xl font-bold text-primary-blue m-0">
              إرسال طلب تبادل
            </h3>
            <p className="font-sans text-xs text-text-secondary m-0 mt-1.5 leading-relaxed">
              اكتب ما تحتاجه من <strong className="text-primary-blue">{partnerName}</strong> بالتفصيل، وسيرد عليك بعرض يحدد الساعات وموعد التسليم.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* اختيار المهارة إذا كان لدى العضو أكثر من مهارة مقدمة */}
            {offeredSkills.length > 1 && (
              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs font-bold text-primary-blue">
                  المهارة المطلوبة
                </label>
                <select
                  value={selectedSkillId}
                  onChange={(e) => setSelectedSkillId(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-border-subtle bg-surface-elevated font-sans text-xs text-text-primary focus:outline-none focus:border-primary-blue"
                >
                  {offeredSkills.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title} {s.description ? `- ${s.description}` : ""}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* حقل صف ما تحتاجه */}
            <div className="flex flex-col gap-1.5">
              <label className="font-sans text-xs font-bold text-primary-blue">
                صف ما تحتاجه
              </label>

              <textarea
                rows={5}
                maxLength={500}
                value={description}
                onFocus={() => setTouched(true)}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="اكتب تفاصيل المهارة أو المساعدة التي تحتاج إليها..."
                className={`w-full p-3.5 rounded-xl border bg-surface-elevated font-sans text-xs sm:text-sm text-text-primary placeholder:text-text-muted focus:outline-none resize-none transition-colors ${
                  touched && trimmedLength < 5
                    ? "border-golden-yellow ring-2 ring-golden-yellow/20"
                    : "border-border-subtle focus:border-primary-blue"
                }`}
              />

              {/* شريط العداد والتنبيه السفلي */}
              <div className="flex items-center justify-between text-[11px] font-sans">
                {touched && trimmedLength < 5 ? (
                  <span className="inline-flex items-center gap-1 text-amber-700 font-bold">
                    <AlertCircle className="w-3.5 h-3.5 text-golden-yellow shrink-0" />
                    <span>اكتب ما تحتاجه قبل إرسال الطلب (5 أحرف على الأقل)</span>
                  </span>
                ) : (
                  <span className="text-text-muted">
                    حافظ على وصفك أوضح حتى العرض أدق
                  </span>
                )}

                <span dir="ltr" className="text-text-muted font-medium">
                  {description.length} / 500
                </span>
              </div>
            </div>

            {apiError && (
              <p className="font-sans text-xs text-error bg-error/10 px-3 py-2 rounded-lg m-0">
                {apiError}
              </p>
            )}

            {/* الزران السفليان باستخدام مكون Button الثابت */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <Button
                type="submit"
                size="md"
                disabled={sendMutation.isPending}
                className="w-full !rounded-xl !bg-primary-blue !text-white hover:opacity-90"
              >
                {sendMutation.isPending ? "جاري الإرسال..." : "إرسال الطلب"}
              </Button>

              <Button
                type="button"
                size="md"
                onClick={onClose}
                className="w-full !rounded-xl border border-border-strong !bg-surface-elevated !text-primary-blue hover:!bg-surface"
              >
                إلغاء
              </Button>
            </div>
          </form>
        </div>
      ) : (
        /* ================== 2. نافذة تم إرسال طلبك بنجاح ================== */
        <div className="bg-surface-elevated border border-border-subtle rounded-[20px] w-full max-w-[400px] p-6 sm:p-7 relative shadow-xl flex flex-col items-center text-center gap-4">
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="absolute top-4 left-4 w-8 h-8 rounded-lg bg-surface text-text-muted hover:text-primary-blue flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* أيقونة الصح الذهبية */}
          <div className="w-14 h-14 rounded-full bg-golden-yellow/25 flex items-center justify-center mt-2">
            <div className="w-10 h-10 rounded-full bg-golden-yellow text-primary-blue flex items-center justify-center">
              <Check className="w-5 h-5 stroke-[3]" />
            </div>
          </div>

          <div>
            <h3 className="font-heading text-xl font-bold text-primary-blue m-0">
              تم إرسال طلبك بنجاح
            </h3>
            <p className="font-sans text-xs text-text-secondary m-0 mt-1.5 leading-relaxed">
              وصل طلبك إلى <strong className="text-primary-blue">{partnerName}</strong>، سيصلك إشعار حين ترد بعرضها.
            </p>
          </div>

          <Button
            type="button"
            size="md"
            onClick={onClose}
            className="w-36 !rounded-xl !bg-primary-blue !text-white hover:opacity-90 mt-1"
          >
            إغلاق
          </Button>
        </div>
      )}
    </div>
  );
}
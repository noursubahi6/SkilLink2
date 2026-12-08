import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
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
      const msg = err?.response?.data?.message || "تعذّر إرسال الطلب حالياً، حاول مرة أخرى.";
      setApiError(Array.isArray(msg) ? msg.join(" • ") : msg);
    },
  });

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
    <AnimatePresence>
      {isOpen && (
        <motion.div
          dir="rtl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div
                key="profile-request-form"
                initial={{ opacity: 0, scale: 0.92, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -16 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative overflow-hidden bg-surface-elevated border border-border-subtle rounded-[20px] w-full max-w-[460px] p-6 shadow-xl flex flex-col gap-4"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-1.5 bg-gradient-to-l from-primary-blue via-secondary-blue to-golden-yellow"
                />

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08, rotate: 90 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ duration: 0.25 }}
                  onClick={onClose}
                  aria-label="إغلاق"
                  className="w-8 h-8 rounded-lg bg-surface text-text-muted hover:text-primary-blue flex items-center justify-center cursor-pointer self-end"
                >
                  <X className="w-4 h-4" />
                </motion.button>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.08 }}
                  className="-mt-4"
                >
                  <h3 className="font-heading text-xl font-bold text-primary-blue m-0">إرسال طلب تبادل</h3>
                  <p className="font-sans text-xs text-text-secondary m-0 mt-1.5 leading-relaxed">
                    اكتب ما تحتاجه من <strong className="text-primary-blue">{partnerName}</strong> بالتفصيل، وسيرد عليك
                    بعرض يحدد الساعات وموعد التسليم.
                  </p>
                </motion.div>

                <motion.form
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.14 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4"
                >
                  {offeredSkills.length > 1 && (
                    <div className="flex flex-col gap-1.5">
                      <label className="font-sans text-xs font-bold text-primary-blue">المهارة المطلوبة</label>
                      <select
                        value={selectedSkillId}
                        onChange={(e) => setSelectedSkillId(e.target.value)}
                        className="w-full h-10 px-3 rounded-xl border border-border-subtle bg-surface-elevated font-sans text-xs text-text-primary focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15 transition-all"
                      >
                        {offeredSkills.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.title} {s.description ? `- ${s.description}` : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-bold text-primary-blue">صف ما تحتاجه</label>

                    <textarea
                      rows={5}
                      maxLength={500}
                      value={description}
                      onFocus={() => setTouched(true)}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="اكتب تفاصيل المهارة أو المساعدة التي تحتاج إليها..."
                      className={`w-full p-3.5 rounded-xl border bg-surface-elevated font-sans text-xs sm:text-sm text-text-primary placeholder:text-text-muted focus:outline-none resize-none transition-all ${
                        touched && trimmedLength < 5
                          ? "border-golden-yellow ring-2 ring-golden-yellow/20"
                          : "border-border-subtle focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15"
                      }`}
                    />

                    <div className="flex items-center justify-between text-[11px] font-sans">
                      {touched && trimmedLength < 5 ? (
                        <span className="inline-flex items-center gap-1 text-amber-700 font-bold">
                          <AlertCircle className="w-3.5 h-3.5 text-golden-yellow shrink-0" />
                          <span>اكتب ما تحتاجه قبل إرسال الطلب (5 أحرف على الأقل)</span>
                        </span>
                      ) : (
                        <span className="text-text-muted">حافظ على وصفك أوضح حتى العرض أدق</span>
                      )}

                      <span dir="ltr" className="text-text-muted font-medium">
                        {description.length} / 500
                      </span>
                    </div>
                  </div>

                  <AnimatePresence>
                    {apiError && (
                      <motion.p
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, x: [0, -5, 5, -3, 3, 0], y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="font-sans text-xs text-error bg-error/10 px-3 py-2 rounded-lg m-0"
                      >
                        {apiError}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <motion.div whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.97 }}>
                      <Button
                        type="submit"
                        size="md"
                        disabled={sendMutation.isPending}
                        className="w-full !rounded-xl !bg-primary-blue !text-white hover:opacity-90"
                      >
                        {sendMutation.isPending ? "جاري الإرسال..." : "إرسال الطلب"}
                      </Button>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                      <Button
                        type="button"
                        size="md"
                        onClick={onClose}
                        className="w-full !rounded-xl border border-border-strong !bg-surface-elevated !text-primary-blue hover:!bg-surface"
                      >
                        إلغاء
                      </Button>
                    </motion.div>
                  </div>
                </motion.form>
              </motion.div>
            ) : (
              <motion.div
                key="profile-request-success"
                initial={{ opacity: 0, scale: 0.9, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative overflow-hidden bg-surface-elevated border border-border-subtle rounded-[20px] w-full max-w-[400px] p-6 sm:p-7 shadow-xl flex flex-col items-center text-center gap-4"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-1.5 bg-gradient-to-l from-primary-blue via-secondary-blue to-golden-yellow"
                />

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08, rotate: 90 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ duration: 0.25 }}
                  onClick={onClose}
                  aria-label="إغلاق"
                  className="absolute top-4 left-4 w-8 h-8 rounded-lg bg-surface text-text-muted hover:text-primary-blue flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </motion.button>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.12 }}
                  className="relative w-14 h-14 rounded-full bg-golden-yellow/25 flex items-center justify-center mt-2"
                >
                  <motion.div
                    animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-full border-2 border-golden-yellow"
                  />
                  <div className="w-10 h-10 rounded-full bg-golden-yellow text-primary-blue flex items-center justify-center">
                    <Check className="w-5 h-5 stroke-[3]" />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  <h3 className="font-heading text-xl font-bold text-primary-blue m-0">تم إرسال طلبك بنجاح</h3>
                  <p className="font-sans text-xs text-text-secondary m-0 mt-1.5 leading-relaxed">
                    وصل طلبك إلى <strong className="text-primary-blue">{partnerName}</strong>، سيصلك إشعار حين ترد
                    بعرضها.
                  </p>
                </motion.div>

                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="mt-1">
                  <Button
                    type="button"
                    size="md"
                    onClick={onClose}
                    className="w-36 !rounded-xl !bg-primary-blue !text-white hover:opacity-90"
                  >
                    إغلاق
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

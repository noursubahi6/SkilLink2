import { useState, useEffect, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, Clock, Check, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { api } from "../../api/axios";
import { useMySkills } from "../../hooks/skills/useSkills";
import Button from "../ui/Button";

export default function RequestSwapModal({ isOpen, onClose, partnerMember }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const partner = partnerMember?.user || partnerMember || {};
  const partnerId = partner.id || partnerMember?.userId || partnerMember?.partnerId || partnerMember?.matchedUserId;

  const [selectedPartnerSkillId, setSelectedPartnerSkillId] = useState("");
  const [selectedMySkillId, setSelectedMySkillId] = useState("");
  const [hours, setHours] = useState(2);
  const [note, setNote] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const { data: partnerDetails } = useQuery({
    queryKey: ["public-user", partnerId],
    enabled: Boolean(isOpen && partnerId),
    queryFn: async () => {
      const { data } = await api.get(`/users/${partnerId}`);
      return data?.data || data;
    },
  });

  const { data: mySkills = [] } = useMySkills();

  const { data: hoursData } = useQuery({
    queryKey: ["my-hours"],
    enabled: isOpen,
    queryFn: async () => {
      const { data } = await api.get("/hours/me");
      return data?.data || data;
    },
  });

  const availableBalance = Number(hoursData?.available ?? 0);

  const partnerOfferedSkills = useMemo(() => {
    const rawSkills =
      partnerDetails?.skills || partner?.skills || (partnerMember?.offeredSkill ? [partnerMember.offeredSkill] : []);
    return rawSkills.filter((s) => !s.kind || s.kind === "OFFER");
  }, [partnerDetails, partner, partnerMember]);

  const myOfferedSkills = useMemo(() => {
    return mySkills.filter((s) => s.kind === "OFFER");
  }, [mySkills]);

  useEffect(() => {
    if (!isOpen) return;
    setSubmittedSummary(null);
    setErrorMsg("");
    setNote("");
    setHours(2);
    setSelectedPartnerSkillId("");
    setSelectedMySkillId("");
  }, [isOpen, partnerId]);

  useEffect(() => {
    if (partnerOfferedSkills.length > 0 && !selectedPartnerSkillId) {
      setSelectedPartnerSkillId(String(partnerOfferedSkills[0].id));
    }
  }, [partnerOfferedSkills, selectedPartnerSkillId]);

  useEffect(() => {
    if (myOfferedSkills.length > 0 && !selectedMySkillId) {
      setSelectedMySkillId(String(myOfferedSkills[0].id));
    }
  }, [myOfferedSkills, selectedMySkillId]);

  const sendRequestMutation = useMutation({
    mutationFn: async (payload) => {
      const { data } = await api.post("/requests", payload);
      return data?.data || data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-requests"] });
      queryClient.invalidateQueries({ queryKey: ["my-hours"] });
      queryClient.invalidateQueries({ queryKey: ["my-profile"] });

      const wantedObj = partnerOfferedSkills.find((s) => String(s.id) === String(selectedPartnerSkillId));
      const offeredObj = myOfferedSkills.find((s) => String(s.id) === String(selectedMySkillId));

      setSubmittedSummary({
        partnerName: partnerDetails?.name || partner.name || "العضو",
        wantedSkillName: wantedObj?.description || wantedObj?.category?.name || "مهارة مطلوبة",
        offeredSkillName: offeredObj?.description || offeredObj?.category?.name || "مهارة مقابلة",
        hours,
        remainingBalance: Math.max(0, availableBalance - hours),
      });
    },
    onError: (err) => {
      const msg = err?.response?.data?.message || "تعذّر إرسال طلب التبادل، تأكد من اختيار المهارات وتوفر رصيد كافٍ.";
      setErrorMsg(Array.isArray(msg) ? msg.join(" • ") : msg);
    },
  });

  const displayPartner = partnerDetails || partner;
  const partnerName = displayPartner.name || "عضو مهارة";
  const initial = partnerName.trim().charAt(0) || "ع";
  const rating = Number(displayPartner.ratingAverage ?? 0).toFixed(1);
  const location = displayPartner.location || "غير محدد";
  const weeklyHours = displayPartner.hoursAvailable ?? 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!selectedPartnerSkillId) {
      setErrorMsg("يرجى اختيار المهارة التي ترغب في تعلمها أولاً.");
      return;
    }

    const offeredObj = myOfferedSkills.find((s) => String(s.id) === String(selectedMySkillId));
    const offeredName = offeredObj?.description || offeredObj?.category?.name || "مهارة مقابلة";

    const fullDescription = [
      `المدة المقترحة: ${hours} ${hours === 1 ? "ساعة" : "ساعات"}`,
      selectedMySkillId ? `المهارة المقابلة: ${offeredName}` : null,
      note.trim() ? `ملاحظات: ${note.trim()}` : null,
    ]
      .filter(Boolean)
      .join(" | ")
      .slice(0, 500);

    sendRequestMutation.mutate({
      skillId: Number(selectedPartnerSkillId),
      description: fullDescription,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && partnerId && (
        <motion.div
          dir="rtl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-primary-blue/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <AnimatePresence mode="wait">
            {!submittedSummary ? (
              <motion.div
                key="request-form"
                initial={{ opacity: 0, scale: 0.92, y: 26 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -20 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative overflow-hidden bg-surface-elevated border border-border-subtle rounded-[24px] w-full max-w-[500px] p-6 shadow-[0_24px_60px_rgba(11,45,122,0.22)] flex flex-col gap-5 my-auto"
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
                  className="absolute top-5 left-5 w-8 h-8 rounded-full bg-surface text-text-muted hover:bg-primary-blue/10 hover:text-primary-blue flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </motion.button>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.08 }}
                >
                  <h3 className="font-heading text-xl font-bold text-primary-blue m-0">إرسال طلب تبادل مهارة</h3>
                  <p className="font-sans text-xs text-text-secondary m-0 mt-1">
                    أنت على وشك اقتراح جلسة تبادل مهارات متكافئة مع {partnerName}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.14 }}
                  whileHover={{ y: -2 }}
                  className="bg-[#FAF7EC] dark:bg-surface border border-golden-yellow/40 dark:border-border-subtle rounded-2xl p-3.5 flex items-center justify-between gap-3 shadow-2xs"
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 320, damping: 20, delay: 0.2 }}
                      className="w-11 h-11 rounded-full bg-golden-yellow text-primary-blue font-heading font-bold text-base flex items-center justify-center shrink-0 ring-4 ring-golden-yellow/25"
                    >
                      {initial}
                    </motion.div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-sans text-sm font-bold text-primary-blue">{partnerName}</span>
                        {displayPartner.untilPremium && (
                          <span className="px-2 py-0.5 rounded-full bg-golden-yellow text-primary-blue font-sans text-[10px] font-bold">
                            عضو مميز
                          </span>
                        )}
                      </div>
                      <span className="block font-sans text-[11px] text-text-muted mt-0.5">
                        {location} • متاح {weeklyHours} ساعات أسبوعياً
                      </span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-elevated border border-golden-yellow/40 font-sans text-xs font-bold text-primary-blue">
                    <Star className="w-3.5 h-3.5 fill-golden-yellow text-golden-yellow" />
                    <span>{rating}</span>
                  </div>
                </motion.div>

                <motion.form
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4"
                >
                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-bold text-primary-blue">
                      المهارة التي ترغب في تعلمها من {partnerName} <span className="text-error">*</span>
                    </label>
                    <select
                      value={selectedPartnerSkillId}
                      onChange={(e) => setSelectedPartnerSkillId(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl border border-border-subtle bg-surface-elevated font-sans text-xs sm:text-sm text-text-primary focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15 transition-all"
                    >
                      {partnerOfferedSkills.length === 0 ? (
                        <option value="">لا توجد مهارات متاحة حالياً</option>
                      ) : (
                        partnerOfferedSkills.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.description || s.category?.name} {s.isPrimary ? "(المهارة الأساسية)" : ""}
                          </option>
                        ))
                      )}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-bold text-primary-blue">
                      المهارة التي ستقدمها في المقابل <span className="text-error">*</span>
                    </label>
                    <select
                      value={selectedMySkillId}
                      onChange={(e) => setSelectedMySkillId(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl border border-border-subtle bg-surface-elevated font-sans text-xs sm:text-sm text-text-primary focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15 transition-all"
                    >
                      {myOfferedSkills.length === 0 ? (
                        <option value="">أضف مهارة تقدمها في ملفك أولاً</option>
                      ) : (
                        myOfferedSkills.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.description || s.category?.name}
                          </option>
                        ))
                      )}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-bold text-primary-blue">
                      عدد الساعات المقترحة للجلسة الأولى
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {[1, 2, 3].map((h) => {
                        const isSelected = hours === h;
                        return (
                          <motion.button
                            key={h}
                            type="button"
                            whileHover={{ y: -2, scale: 1.02 }}
                            whileTap={{ scale: 0.96 }}
                            transition={{ duration: 0.2 }}
                            onClick={() => setHours(h)}
                            className={`relative h-10 rounded-xl font-sans text-xs font-bold border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                              isSelected
                                ? "border-primary-blue bg-primary-blue text-white shadow-xs"
                                : "border-border-subtle bg-surface-elevated text-text-secondary hover:border-primary-blue/40 hover:text-primary-blue"
                            }`}
                          >
                            <span>{h === 3 ? "3 ساعات" : `${h} ساعة`}</span>
                            {isSelected && (
                              <motion.span
                                layoutId="selectedHourDot"
                                className="w-2 h-2 rounded-full bg-golden-yellow"
                              />
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-[#FAF7EC] dark:bg-surface border border-golden-yellow/40 dark:border-border-subtle rounded-xl p-3.5 flex items-start gap-2.5">
                    <motion.div
                      animate={{ rotate: [0, 12, -12, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                      className="shrink-0 mt-0.5"
                    >
                      <Clock className="w-4 h-4 text-golden-yellow" />
                    </motion.div>
                    <div className="font-sans text-xs">
                      <span className="font-bold text-primary-blue block">
                        رصيدك الحالي: {availableBalance} ساعات متاحة
                      </span>
                      <span className="text-[11px] text-text-secondary mt-0.5 block leading-relaxed">
                        سيتم حجز {hours} ساعات ضماناً عند قبول العرض، ولن تُخصم رسمياً من رصيد حسابك إلا بعد اكتمال
                        الجلسة وتأكيد الطرفين.
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-xs font-bold text-primary-blue">
                      رسالة أو تفاصيل إضافية <span className="text-text-muted font-normal">(اختياري)</span>
                    </label>
                    <textarea
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="اكتب رسالة قصيرة توضح فيها مستواك الحالي ومواعيدك المفضلة..."
                      className="w-full p-3 rounded-xl border border-border-subtle bg-surface-elevated font-sans text-xs text-text-primary focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15 resize-none transition-all"
                    />
                  </div>

                  <AnimatePresence>
                    {errorMsg && (
                      <motion.p
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, x: [0, -5, 5, -3, 3, 0], y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="font-sans text-xs text-error bg-error/10 px-3 py-2 rounded-lg m-0"
                      >
                        {errorMsg}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <motion.div whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.97 }} className="flex-1">
                      <Button
                        type="submit"
                        size="md"
                        disabled={sendRequestMutation.isPending}
                        className="w-full !rounded-xl !bg-primary-blue !text-white hover:opacity-95 shadow-xs gap-2"
                      >
                        <span>{sendRequestMutation.isPending ? "جاري الإرسال..." : "تأكيد وإرسال الطلب"}</span>
                        <ArrowLeft className="w-4 h-4 text-golden-yellow" />
                      </Button>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                      <Button
                        type="button"
                        size="md"
                        onClick={onClose}
                        className="!rounded-xl border border-border-strong !bg-surface-elevated !text-primary-blue hover:!bg-surface px-6"
                      >
                        إلغاء
                      </Button>
                    </motion.div>
                  </div>
                </motion.form>
              </motion.div>
            ) : (
              <motion.div
                key="request-success"
                initial={{ opacity: 0, scale: 0.9, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative overflow-hidden bg-surface-elevated border border-border-subtle rounded-[24px] w-full max-w-[460px] p-6 sm:p-7 shadow-[0_24px_60px_rgba(11,45,122,0.22)] flex flex-col items-center text-center gap-5 my-auto"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-1.5 bg-gradient-to-l from-primary-blue via-secondary-blue to-golden-yellow"
                />

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08, rotate: 90 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={onClose}
                  aria-label="إغلاق"
                  className="absolute top-4 left-4 w-8 h-8 rounded-full bg-surface text-text-muted hover:text-primary-blue flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </motion.button>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.12 }}
                  className="relative w-16 h-16 rounded-full bg-golden-yellow/25 flex items-center justify-center mt-1"
                >
                  <motion.div
                    animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-full border-2 border-golden-yellow"
                  />
                  <div className="w-11 h-11 rounded-full bg-primary-blue text-golden-yellow flex items-center justify-center shadow-sm">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.2 }}
                >
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-primary-blue m-0">
                    تم إرسال طلب التبادل بنجاح!
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-text-secondary m-0 mt-1.5 leading-relaxed">
                    تم إرسال اقتراحك إلى <strong className="text-primary-blue">{submittedSummary.partnerName}</strong>.
                    ستتلقى إشعاراً فور قبول الطلب لتنسيق موعد الجلسة الأولى وبدء التبادل المعرفي.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.28 }}
                  className="w-full rounded-2xl bg-[#FAF7EC] dark:bg-surface border border-golden-yellow/40 dark:border-border-subtle p-4 flex flex-col gap-3 text-xs font-sans"
                >
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#EDE6D3] dark:border-border-subtle">
                    <span className="font-bold text-primary-blue">تفاصيل الاتفاقية المقترحة</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary-blue/25 text-primary-blue font-bold text-[11px]">
                      بانتظار الموافقة
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-text-muted">المهارة المطلوبة:</span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-primary-blue">{submittedSummary.wantedSkillName}</span>
                      <span className="px-2 py-0.5 rounded-full bg-golden-yellow text-primary-blue font-bold text-[10px]">
                        {submittedSummary.hours} ساعات
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-text-muted">المهارة المقابلة:</span>
                    <span className="font-bold text-primary-blue">{submittedSummary.offeredSkillName}</span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#EDE6D3] dark:border-border-subtle">
                    <span className="text-text-muted">حالة رصيد الساعات:</span>
                    <div className="text-left">
                      <span className="block font-bold text-amber-700">
                        تم حجز {submittedSummary.hours} ساعات ضماناً مؤقتاً
                      </span>
                      <span className="block text-[10px] text-text-muted">
                        الرصيد المتبقي: {submittedSummary.remainingBalance} ساعة
                      </span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.35 }}
                  className="w-full flex items-center gap-3 pt-1"
                >
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="flex-1">
                    <Button
                      size="md"
                      onClick={() => {
                        onClose();
                        navigate("/requests");
                      }}
                      className="w-full !rounded-xl !bg-primary-blue !text-white hover:opacity-95 gap-2"
                    >
                      <span>متابعة طلباتي</span>
                      <ArrowLeft className="w-4 h-4 text-golden-yellow" />
                    </Button>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                    <Button
                      size="md"
                      onClick={() => {
                        onClose();
                        navigate("/profile");
                      }}
                      className="!rounded-xl border border-border-strong !bg-surface-elevated !text-primary-blue hover:!bg-surface px-4"
                    >
                      العودة للملف الشخصي
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { useEffect, useRef, useState } from "react";
import { X, FileText, CheckCircle2 } from "lucide-react";
import { useAgreementActions } from "../../../hooks/agreements/useAgreements";

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_EXTENSIONS = [
  "pdf",
  "png",
  "jpg",
  "jpeg",
  "webp",
  "zip",
  "docx",
  "xlsx",
  "pptx",
];

const resolveAgreementId = (value) => {
  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed || trimmed === "[object Object]") return "";
    return trimmed;
  }
  if (value && typeof value === "object") {
    const candidate =
      value.id ?? value.agreementId ?? value.data?.id ?? value.agreement?.id;
    if (typeof candidate === "number" && Number.isFinite(candidate)) {
      return String(candidate);
    }
    if (typeof candidate === "string") {
      const trimmed = candidate.trim();
      if (trimmed && trimmed !== "[object Object]") return trimmed;
    }
  }
  return "";
};

const formatError = (err) => {
  const msg = err?.response?.data?.message;
  if (Array.isArray(msg)) return msg.join(" • ");
  if (typeof msg === "string" && msg.trim()) return msg;
  return err?.message || "تعذر تسليم الخدمة. تحقق من الملف وحاول مرة أخرى.";
};

export default function DeliverServiceModal({
  isOpen,
  onClose,
  agreementId,
  skillName,
}) {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [note, setNote] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const cleanAgreementId = resolveAgreementId(agreementId);
  const { deliverMutation } = useAgreementActions(cleanAgreementId);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape" && !deliverMutation.isPending) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, deliverMutation.isPending]);

  if (!isOpen) return null;

  const validateAndSetFile = (file) => {
    setErrorMsg("");
    if (!file) return;

    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setErrorMsg(
        "صيغة الملف غير مدعومة. الصيغ المسموحة: PDF, PNG, JPG, WEBP, ZIP, DOCX, XLSX, PPTX."
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrorMsg("حجم الملف يتجاوز الحد الأقصى المسموح (10 MB).");
      return;
    }

    setSelectedFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer?.files?.[0];
    validateAndSetFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!cleanAgreementId || !/^\d+$/.test(cleanAgreementId)) {
      setErrorMsg("رقم الاتفاقية غير صالح. أعد فتح صفحة الاتفاقية وحاول مجدداً.");
      return;
    }

    if (!selectedFile) {
      setErrorMsg("رفع ملف التسليم النهائي إلزامي قبل تأكيد التسليم.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    if (note.trim()) {
      formData.append("note", note.trim());
    }

    deliverMutation.mutate(
      {
        agreementId: cleanAgreementId,
        id: cleanAgreementId,
        formData,
        file: selectedFile,
        note: note.trim(),
      },
      {
        onSuccess: () => {
          setSelectedFile(null);
          setNote("");
          onClose();
        },
        onError: (err) => setErrorMsg(formatError(err)),
      }
    );
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/65 p-3 sm:p-5 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !deliverMutation.isPending) onClose();
      }}
      role="presentation"
    >
      <section
        dir="rtl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="deliver-service-title"
        className="relative max-h-[92vh] w-full max-w-[520px] overflow-y-auto rounded-[22px] border border-border-subtle bg-surface p-5 shadow-2xl sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          disabled={deliverMutation.isPending}
          aria-label="إغلاق"
          className="bg-surface-elevated border border-border-subtle text-text-muted hover:text-primary-blue hover:bg-surface absolute left-5 top-5 flex h-8 w-8 items-center justify-center rounded-full transition disabled:opacity-40 cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="mb-5">
          <div className="flex flex-wrap items-center gap-2">
            <h2
              id="deliver-service-title"
              className="m-0 text-xl font-extrabold text-primary-blue"
            >
              تسليم الخدمة
            </h2>
            <span className="rounded-full bg-secondary-blue/20 px-2.5 py-0.5 text-[10px] font-bold text-primary-blue">
              رفع الملف إلزامي
            </span>
          </div>
          <p className="mt-1 mb-0 text-xs text-text-secondary">
            أرفق ملف التسليم النهائي لاتفاقية «{skillName || "الخدمة"}».
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <span className="mb-1.5 block text-xs font-bold text-text-primary">
              ملف التسليم (إلزامي)
            </span>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.webp,.zip,.docx,.xlsx,.pptx"
              onChange={(e) => validateAndSetFile(e.target.files?.[0])}
              className="hidden"
            />

            <div
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-7 text-center transition cursor-pointer ${
                isDragging
                  ? "border-primary-blue bg-primary-blue/10"
                  : selectedFile
                    ? "border-success bg-success/10"
                    : "border-secondary-blue/60 bg-secondary-blue/10 hover:border-primary-blue"
              }`}
            >
              {selectedFile ? (
                <>
                  <CheckCircle2 className="h-7 w-7 text-success" />
                  <span className="text-xs font-bold text-text-primary break-all">
                    {selectedFile.name}
                  </span>
                  <span className="text-[10px] text-text-muted">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • اضغط لتغيير الملف
                  </span>
                </>
              ) : (
                <>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-elevated border border-border-subtle text-primary-blue">
                    <FileText className="h-5 w-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-primary-blue">
                    اسحب الملف هنا أو اضغط للاختيار
                  </span>
                  <span className="text-[10px] text-text-muted leading-relaxed">
                    الحد الأقصى لحجم الملف: 10 MB • الصيغ المدعومة: PDF, PNG, JPG, WEBP, ZIP, DOCX, XLSX, PPTX
                  </span>
                </>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="deliver-note"
              className="mb-1.5 block text-xs font-bold text-text-primary"
            >
              ملاحظة (اختياري)
            </label>
            <textarea
              id="deliver-note"
              rows={3}
              maxLength={1000}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="أضف ملاحظة توضيحية حول الملف المسلّم..."
              className="w-full resize-none rounded-xl border border-border-subtle bg-surface-elevated p-3 text-xs sm:text-sm text-text-primary placeholder:text-text-muted outline-none transition focus:border-primary-blue"
            />
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="m-0 rounded-xl border border-error/30 bg-error/10 px-3 py-2 text-xs font-bold text-error"
            >
              {errorMsg}
            </p>
          )}

          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-start">
            <button
              type="button"
              onClick={onClose}
              disabled={deliverMutation.isPending}
              className="h-11 rounded-xl border border-border-strong bg-surface-elevated px-6 text-xs sm:text-sm font-bold text-text-primary transition hover:bg-surface disabled:opacity-50 cursor-pointer"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={!selectedFile || deliverMutation.isPending}
              className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl px-6 text-xs sm:text-sm font-bold transition ${
                !selectedFile || deliverMutation.isPending
                  ? "bg-surface-elevated border border-border-subtle text-text-muted cursor-not-allowed opacity-70"
                  : "bg-primary-blue text-white hover:opacity-90 cursor-pointer"
              }`}
            >
              <CheckCircle2 size={16} />
              <span>
                {deliverMutation.isPending ? "جاري التسليم..." : "تأكيد التسليم"}
              </span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
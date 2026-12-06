import { useAgreementActions } from "../../../hooks/agreements/useAgreements";
import Button from "../../../components/ui/Button";
import BrandLoader from "../../../components/ui/BrandLoader";
import { Clock, CheckCircle2 } from "lucide-react";

const STATUS_LABELS = {
  ACTIVE: "قيد التنفيذ",
  DELIVERED: "بانتظار التأكيد",
  COMPLETED: "مكتملة",
  CANCELLED: "ملغاة",
};

export default function AgreementsTab({ agreements, isLoading }) {
  const { deliverMutation, confirmMutation } = useAgreementActions();

  if (isLoading) {
    return <BrandLoader text="جاري تحميل الاتفاقيات..." />;
  }

  if (agreements.length === 0) {
    return (
      <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-8 text-center text-xs text-text-muted">
        لا توجد اتفاقيات جارية أو مكتملة حالياً.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3.5">
      {agreements.map((ag) => (
        <div
          key={ag.id}
          className="bg-surface-elevated border border-border-subtle rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 shadow-2xs"
        >
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-heading text-sm sm:text-base font-bold text-primary-blue">
                اتفاقية تبادل #{ag.id}
              </span>
              <span
                className={`whitespace-nowrap px-2.5 py-0.5 rounded-full font-sans text-[10px] font-bold ${
                  ag.status === "COMPLETED"
                    ? "bg-success/15 text-success"
                    : ag.status === "ACTIVE"
                    ? "bg-sky-100 dark:bg-primary-blue/20 text-primary-blue"
                    : "bg-golden-yellow/20 text-amber-900 dark:text-golden-yellow"
                }`}
              >
                {STATUS_LABELS[ag.status] || ag.status}
              </span>
            </div>

            <div className="flex items-center gap-3 font-sans text-xs text-text-secondary">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-primary-blue shrink-0" />
                {ag.hours || 0} ساعات محجوزة
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
            {ag.status === "ACTIVE" && (
              <Button
                size="sm"
                onClick={() => deliverMutation.mutate(ag.id)}
                disabled={deliverMutation.isPending}
                className="w-full sm:w-auto !rounded-xl !bg-primary-blue !text-white hover:opacity-90"
              >
                تسليم الخدمة
              </Button>
            )}

            {ag.status === "DELIVERED" && (
              <Button
                size="sm"
                onClick={() => confirmMutation.mutate(ag.id)}
                disabled={confirmMutation.isPending}
                className="w-full sm:w-auto !rounded-xl !bg-success !text-white hover:opacity-90"
              >
                تأكيد الاستلام
              </Button>
            )}

            {ag.status === "COMPLETED" && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-success">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                مكتملة
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  Plus,
  History,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import BrandLoader from "../../components/ui/BrandLoader";
import {
  useHoursBalanceSummary,
  useHourTransactionsList,
} from "../../hooks/hoursBank/useHoursBank";
import { formatHoursClock } from "../../api/hoursBank/hoursApi";

const formatTxDate = (raw) => {
  if (!raw) return "—";
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return String(raw);
  return date.toISOString().slice(0, 10).replace(/-/g, "/");
};

const getTxTitle = (tx) =>
  tx?.title ||
  tx?.description ||
  tx?.reason ||
  tx?.movement ||
  "حركة ساعات";

const getTxTypeLabel = (tx) => {
  const rawType = String(tx?.type || tx?.category || tx?.kind || "").toUpperCase();
  if (rawType.includes("SWAP") || rawType.includes("EXCHANGE") || rawType.includes("TRADE")) {
    return "تبادل مهارة";
  }
  if (rawType.includes("SERVICE") || rawType.includes("REQUEST") || rawType.includes("SPENT")) {
    return "طلب خدمة";
  }
  if (rawType.includes("WELCOME") || rawType.includes("GIFT") || rawType.includes("BONUS")) {
    return "هدية ترحيبية";
  }
  if (rawType.includes("PACKAGE") || rawType.includes("PURCHASE") || rawType.includes("BUY")) {
    return "شراء باقة";
  }
  return tx?.typeLabel || tx?.type || "حركة رصيد";
};

const getTxSkillTitle = (tx) =>
  tx?.skillTitle ||
  tx?.skill?.title ||
  tx?.skill?.name ||
  tx?.skillName ||
  tx?.note ||
  "تبادل مهارات";

const getTxHoursValue = (tx) => {
  const rawVal =
    tx?.hours ??
    tx?.amount ??
    tx?.deltaHours ??
    tx?.hoursDelta ??
    0;
  const num = Number(rawVal) || 0;
  const rawType = String(tx?.type || tx?.direction || "").toUpperCase();
  const isDebit =
    num < 0 ||
    rawType.includes("DEBIT") ||
    rawType.includes("SPENT") ||
    rawType.includes("CONSUMED") ||
    rawType.includes("WITHDRAW");

  const absClock = formatHoursClock(Math.abs(num));
  return {
    isDebit,
    displayText: isDebit ? `-${absClock} ساعة` : `+${absClock} ساعة`,
  };
};

const getTxStatusLabel = (tx) => {
  const st = String(tx?.status || "COMPLETED").toUpperCase();
  if (["COMPLETED", "CONFIRMED", "DONE", "SUCCESS"].includes(st)) return "مكتمل";
  if (["PENDING", "RESERVED", "ACTIVE"].includes(st)) return "قيد التنفيذ";
  if (["CANCELLED", "CANCELED", "FAILED"].includes(st)) return "ملغى";
  return tx?.status || "مكتمل";
};

export default function HoursBankPage() {
  const [page, setPage] = useState(1);
  const limit = 5;

  const {
    data: balanceData,
    isLoading: isBalanceLoading,
    isError: isBalanceError,
  } = useHoursBalanceSummary();

  const {
    data: txData,
    isLoading: isTxLoading,
    isError: isTxError,
  } = useHourTransactionsList({ page, limit });

  const availableHours = balanceData?.availableHours ?? 0;
  const reservedHours = balanceData?.reservedHours ?? 0;
  const totalHours = balanceData?.totalHours ?? availableHours + reservedHours;
  const earnedHours = balanceData?.earnedHours ?? 0;
  const spentHours = balanceData?.spentHours ?? 0;

  const availablePercent =
    totalHours > 0 ? Math.min(100, Math.max(0, (availableHours / totalHours) * 100)) : 0;

  const transactions = txData?.items || [];
  const meta = txData?.meta || { page: 1, limit, total: 0, totalPages: 1 };

  const startItem = meta.total === 0 ? 0 : (meta.page - 1) * meta.limit + 1;
  const endItem = Math.min(meta.total, meta.page * meta.limit);

  const pageNumbers = Array.from({ length: meta.totalPages || 1 }, (_, i) => i + 1);

  return (
    <main
      dir="rtl"
      className="bg-surface dark:bg-bg-neutral transition-colors duration-200"
    >
      {/* الجزء العلوي: الرأس والبطاقات الثلاث */}
      <div className="bg-surface dark:bg-bg-neutral pt-6 pb-8 sm:pb-10">
        <div className="skillink-container flex flex-col gap-5 sm:gap-6">
          <nav
            aria-label="مسار الصفحة"
            className="font-sans text-xs text-text-muted"
          >
            <Link to="/" className="hover:text-primary-blue">
              الرئيسية
            </Link>
            <span className="mx-1.5">‹</span>
            <span className="font-bold text-text-primary">
              بنك الساعات
            </span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="m-0 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-text-primary">
                بنك الساعات
              </h1>
              <p className="mt-1.5 mb-0 font-sans text-xs sm:text-sm text-text-secondary">
                إدارة وإحصائيات رصيد ساعاتك في منصة مهارة بمهارة
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border-subtle bg-surface-elevated px-3.5 py-1.5 font-sans text-xs font-bold text-text-primary">
              <ShieldCheck className="h-4 w-4 text-success shrink-0" />
              <span>نظام التبادل العادل: ساعة بساعة</span>
            </div>
          </div>

          {isBalanceLoading ? (
            <div className="py-10">
              <BrandLoader text="جاري تحميل رصيد الساعات..." />
            </div>
          ) : isBalanceError ? (
            <div className="rounded-2xl border border-error/40 bg-error/10 p-5 text-xs font-bold text-error">
              تعذر جلب بيانات رصيد الساعات حالياً. يرجى المحاولة لاحقاً.
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
              {/* البطاقة الزرقاء: الرصيد المتاح حالياً */}
              <div className="lg:col-span-5 relative overflow-hidden rounded-[22px] bg-gradient-to-br from-primary-blue via-primary-blue to-secondary-blue dark:from-primary-blue dark:to-surface-elevated p-5 sm:p-6 text-white shadow-md flex flex-col justify-between gap-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="font-sans text-xs text-white/80">
                      الرصيد المتاح حالياً
                    </span>
                    <div className="flex items-baseline gap-2 mt-1 flex-wrap">
                      <span
                        dir="ltr"
                        className="font-heading text-3xl sm:text-4xl font-extrabold text-golden-yellow"
                      >
                        {formatHoursClock(availableHours)}
                      </span>
                      <span className="font-sans text-sm font-bold text-white">
                        ساعة متاحة
                      </span>
                    </div>
                  </div>

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                    <Wallet className="h-5 w-5" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-sans text-[11px] text-white/85">
                    <span>
                      المتاح للاستخدام: {formatHoursClock(availableHours)} ساعة • محجوز في
                      الاتفاقيات: {formatHoursClock(reservedHours)} ساعة
                    </span>
                  </div>

                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-golden-yellow transition-all duration-300"
                      style={{ width: `${availablePercent}%` }}
                    />
                  </div>

                  <p className="m-0 font-sans text-[11px] text-white/75">
                    رصيدك محمي بالكامل ولا ينتهي صلاحيته طالما حسابك نشط.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="font-sans text-xs font-bold text-white/90">
                    إجمالي الرصيد الكلي: {formatHoursClock(totalHours)} ساعة
                  </span>

                  <Link
                    to="/membership#buy-hours-packages"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-golden-yellow px-4 py-2.5 font-sans text-xs font-extrabold text-ink-black transition hover:brightness-105"
                  >
                    <Plus className="h-4 w-4 stroke-[2.5]" />
                    <span>شراء ساعات</span>
                  </Link>
                </div>
              </div>

              {/* البطاقة الثانية: إجمالي الساعات المكتسبة */}
              <div className="lg:col-span-4 rounded-[22px] border border-border-subtle bg-surface-elevated p-5 sm:p-6 shadow-2xs flex flex-col justify-between gap-6">
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-full bg-baby-blue dark:bg-surface px-3 py-1 font-sans text-[11px] font-bold text-primary-blue">
                    {balanceData?.earnedGrowthText || "+18% هذا الشهر"}
                  </span>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-baby-blue dark:bg-surface text-primary-blue">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="font-sans text-xs text-text-muted">
                    إجمالي الساعات المكتسبة
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span
                      dir="ltr"
                      className="font-heading text-2xl sm:text-3xl font-extrabold text-primary-blue"
                    >
                      +{formatHoursClock(earnedHours)}
                    </span>
                    <span className="font-sans text-xs font-bold text-primary-blue">
                      ساعة
                    </span>
                  </div>
                </div>

                <p className="m-0 font-sans text-[11px] leading-5 text-text-secondary">
                  ساعات مكتسبة من تقديم المهارات والمكافآت الترحيبية.
                </p>
              </div>

              {/* البطاقة الثالثة: إجمالي الساعات المستهلكة */}
              <div className="lg:col-span-3 rounded-[22px] border border-border-subtle bg-surface-elevated p-5 sm:p-6 shadow-2xs flex flex-col justify-between gap-6">
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-full bg-surface px-3 py-1 font-sans text-[11px] font-bold text-text-secondary">
                    {balanceData?.completedRequestsCount || 0} طلبات مكتملة
                  </span>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-error/15 text-error">
                    <TrendingDown className="h-5 w-5" />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="font-sans text-xs text-text-muted">
                    إجمالي الساعات المستهلكة
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span
                      dir="ltr"
                      className="font-heading text-2xl sm:text-3xl font-extrabold text-error"
                    >
                      -{formatHoursClock(spentHours)}
                    </span>
                    <span className="font-sans text-xs font-bold text-error">
                      ساعة
                    </span>
                  </div>
                </div>

                <p className="m-0 font-sans text-[11px] leading-5 text-text-secondary">
                  ساعات مستخدمة في طلب خدمات واستشارات من أعضاء المنصة.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* الجزء السفلي: سجل حركات الساعات */}
      <div className="bg-baby-blue dark:bg-surface pt-6 sm:pt-8 pb-8 border-t border-border-subtle">
        <div className="skillink-container">
          <div className="rounded-[24px] border border-border-subtle bg-surface-elevated p-4 sm:p-6 lg:p-7 shadow-2xs">
            <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="m-0 font-heading text-lg sm:text-xl lg:text-2xl font-extrabold text-text-primary">
                  سجل حركات الساعات
                </h2>
                <p className="mt-1 mb-0 font-sans text-xs text-text-secondary">
                  متابعة دقيقة لجميع الساعات المكتسبة والمستهلكة في حسابك
                </p>
              </div>

              <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 font-sans text-xs font-bold text-text-primary">
                <History className="h-3.5 w-3.5" />
                <span>آخر تحديث: اليوم</span>
              </div>
            </div>

            {isTxLoading ? (
              <div className="py-10">
                <BrandLoader text="جاري تحميل سجل حركات الساعات..." />
              </div>
            ) : isTxError ? (
              <div className="rounded-2xl border border-error/40 bg-error/10 p-5 text-xs font-bold text-error">
                تعذر تحميل سجل حركات الساعات حالياً.
              </div>
            ) : transactions.length === 0 ? (
              <div className="rounded-2xl border border-border-subtle bg-surface p-10 text-center font-sans text-xs text-text-muted">
                لا توجد حركات ساعات مسجلة حتى الآن.
              </div>
            ) : (
              <>
                <div className="overflow-x-auto rounded-2xl border border-border-subtle">
                  <table className="w-full min-w-[680px] border-collapse text-right font-sans text-xs">
                    <thead>
                      <tr className="bg-primary-blue text-white">
                        <th className="px-4 py-3.5 font-bold">الحركة / العملية</th>
                        <th className="px-4 py-3.5 font-bold">النوع</th>
                        <th className="px-4 py-3.5 font-bold">المهارة / الخدمة</th>
                        <th className="px-4 py-3.5 font-bold">التاريخ</th>
                        <th className="px-4 py-3.5 font-bold">مقدار الساعات</th>
                        <th className="px-4 py-3.5 font-bold">الحالة</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {transactions.map((tx, idx) => {
                        const { isDebit, displayText } = getTxHoursValue(tx);
                        return (
                          <tr
                            key={tx?.id ?? `${page}-${idx}`}
                            className="bg-surface-elevated transition hover:bg-surface"
                          >
                            <td className="px-4 py-4 font-bold text-text-primary">
                              {getTxTitle(tx)}
                            </td>
                            <td className="px-4 py-4 text-text-secondary">
                              {getTxTypeLabel(tx)}
                            </td>
                            <td className="px-4 py-4 text-text-secondary">
                              {getTxSkillTitle(tx)}
                            </td>
                            <td
                              className="px-4 py-4 text-text-muted"
                              dir="ltr"
                            >
                              {formatTxDate(tx?.createdAt || tx?.date)}
                            </td>
                            <td className="px-4 py-4">
                              <span
                                dir="ltr"
                                className={`inline-block rounded-full px-3 py-1 text-[11px] font-extrabold ${
                                  isDebit
                                    ? "bg-error/15 text-error"
                                    : "bg-baby-blue dark:bg-surface text-primary-blue"
                                }`}
                              >
                                {displayText}
                              </span>
                            </td>
                            <td className="px-4 py-4">
                              <span className="inline-flex items-center gap-1 rounded-full bg-surface px-3 py-1 text-[11px] font-bold text-text-primary">
                                <span>✓</span>
                                <span>{getTxStatusLabel(tx)}</span>
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3 font-sans text-xs text-text-muted">
                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={meta.page <= 1}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-border-subtle bg-surface px-3 text-xs font-bold text-text-secondary transition hover:bg-surface-elevated disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                      <span>السابق</span>
                    </button>

                    {pageNumbers.map((num) => {
                      const active = num === meta.page;
                      return (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setPage(num)}
                          className={`h-8 min-w-8 rounded-lg px-2.5 text-xs font-extrabold transition cursor-pointer ${
                            active
                              ? "bg-primary-blue text-white"
                              : "border border-border-subtle bg-surface text-text-secondary hover:bg-surface-elevated"
                          }`}
                        >
                          {num}
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
                      disabled={meta.page >= meta.totalPages}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-border-subtle bg-surface px-3 text-xs font-bold text-text-secondary transition hover:bg-surface-elevated disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                    >
                      <span>التالي</span>
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div>
                    عرض {startItem}-{endItem} من أصل {meta.total} حركة
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
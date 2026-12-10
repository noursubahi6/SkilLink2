import { motion } from 'framer-motion';
import { Clock3, Plus, Search, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const BANK_STEPS = [
  { number: '01', label: 'قدّم مهاراتك', icon: Plus },
  { number: '02', label: 'اكسب ساعات', icon: Clock3 },
  { number: '03', label: 'تعلّم مهارة جديدة', icon: Search },
];

export default function TimeBankSection() {
  return (
    <section id="time-bank" dir="rtl" className="bg-bg-neutral py-12 sm:py-16 lg:py-20">
      <div className="skillink-container mx-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        {/* النص التعريفي والزر - الجهة اليمنى */}
        <motion.div
          initial={{ opacity: 0, x: 22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="order-1 flex flex-col items-start text-right"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-golden-yellow/20 px-3 py-1.5 text-[10px] font-bold text-text-secondary">
            نظام قائم بساعة
            <Clock3 size={12} />
          </span>

          <h2 className="m-0 font-heading text-2xl font-extrabold leading-tight text-text-primary sm:text-3xl lg:text-[34px]">
            وقتك هو رصيدك!
          </h2>
          <p className="mb-0 mt-4 max-w-[390px] text-xs leading-7 text-text-muted sm:text-sm">
            كل ساعة تقدمها في تعليم مهارة تتحول إلى رصيد يمكنك استخدامه لتعلم
            مهارات جديدة من الآخرين.
          </p>

          <Link
            to="/hours-bank"
            className="mt-6 inline-flex h-11 items-center gap-3 rounded-xl bg-primary-blue px-6 text-xs font-bold text-white shadow-[0_5px_12px_rgba(15,55,130,0.16)] transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-blue/40 focus:ring-offset-2"
          >
            اكتشف بنك الساعات
            <ArrowLeft size={15} />
          </Link>
        </motion.div>

        {/* لوحة بنك الساعات - الجهة اليسرى */}
        <motion.div
          initial={{ opacity: 0, x: -22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: 'easeOut', delay: 0.08 }}
          className="order-2 w-full rounded-[22px] bg-surface p-4 shadow-[0_8px_30px_rgba(20,48,100,0.06)] sm:p-5 lg:p-6"
        >
          {/* رصيدك الحالي */}
          <div className="flex min-h-[86px] items-center justify-between rounded-[15px] bg-primary-blue px-4 py-4 text-white shadow-[0_5px_12px_rgba(10,45,120,0.18)] sm:min-h-[94px] sm:px-5">
            <div className="text-right">
              <span className="mb-1 block  font-medium text-white/75">
                رصيدك الحالي
              </span>
              <div className="flex items-baseline justify-end gap-2">
                <strong dir="ltr" className="text-[29px] font-extrabold leading-none tracking-tight sm:text-[32px]">
                  02:00
                </strong>
                <span className="text-[11px] font-bold text-golden-yellow">ساعة</span>
              </div>
            </div>
            
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-golden-yellow">
              <Clock3 size={20} />
            </span>

            
          </div>

          {/* خطوات كسب الساعات واستخدامها */}
          <div className="mt-4 grid grid-cols-[minmax(0,1fr)_18px_minmax(0,1fr)_18px_minmax(0,1fr)] items-center gap-1 sm:gap-2">
            {BANK_STEPS.map((step, index) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="contents">
                  <div className="flex min-h-[76px] flex-col items-center justify-center gap-2 rounded-xl bg-surface-elevated px-1.5 py-3 text-center shadow-[0_3px_9px_rgba(20,48,100,0.06)] sm:min-h-[82px] sm:px-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-baby-blue text-text-primary">
                      <Icon size={15} />
                    </span>
                    <span className="text-[9px] font-bold leading-4 text-text-secondary sm:text-[10px]">
                      {step.number} - {step.label}
                    </span>
                  </div>
                               {index < BANK_STEPS.length - 1 && (
                    <span className="flex items-center justify-center text-text-muted/70" aria-hidden="true">
                      <ArrowLeft size={14} />
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mb-0 mt-4 text-center text-[10px] leading-6 text-text-muted sm:text-[11px]">
            كل ساعة تخصصها لمشاركة مهاراتك، تمنحك رصيداً لتعلم مهارة جديدة.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

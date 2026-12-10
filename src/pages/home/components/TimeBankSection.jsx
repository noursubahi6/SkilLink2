import { motion } from 'framer-motion';
import { Clock3, Plus, Search, Gift, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const BANK_STEPS = [
  { number: '01', label: 'قدّم مهاراتك', icon: Plus },
  { number: '02', label: 'اكسب ساعات', icon: Clock3 },
  { number: '03', label: 'تعلّم مهارة جديدة', icon: Search },
];

export default function TimeBankSection() {
  return (
    <section id="time-bank" dir="rtl" className="bg-bg-neutral py-section-y">
      <div className="skillink-container grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
        {/* النص يميناً */}
        <motion.div initial={{ opacity: 0, x: 22 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="order-1 text-right">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-golden-yellow/15 px-3 py-1 text-[10px] font-bold text-text-secondary"><Gift size={12} /> نظام قائم بساعة</span>
          <h2 className="m-0 font-heading text-2xl font-extrabold leading-relaxed text-text-primary sm:text-3xl">وقتك هو رصيدك!</h2>
          <p className="mt-2 max-w-[390px] text-xs leading-6 text-text-muted sm:text-sm">كل ساعة تقدمها في تعليم مهارة تتحول إلى رصيد يمكنك استخدامه لتعلم مهارات جديدة من الآخرين.</p>
          <Link to="/hours-bank" className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-primary-blue px-5 text-[11px] font-bold text-white shadow-sm transition hover:-translate-y-0.5">اكتشف بنك الساعات <ArrowLeft size={14} /></Link>
        </motion.div>

        {/* مخطط بنك الساعات يساراً */}
        <motion.div initial={{ opacity: 0, x: -22 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="order-2 rounded-2xl bg-surface p-3 shadow-sm sm:p-4">
          <div className="flex items-center justify-between rounded-xl bg-primary-blue px-4 py-3 text-white shadow-md sm:px-5 sm:py-4">
            <span className="flex items-center gap-2 text-[10px] text-white/80"><Clock3 size={15} /> رصيدك الحالي</span>
            <div className="text-left"><strong dir="ltr" className="block text-2xl font-extrabold sm:text-3xl">02:00</strong><span className="text-[9px] text-white/80">ساعة</span></div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {BANK_STEPS.map((step) => {
              const Icon = step.icon;
              return <div key={step.number} className="flex min-h-[62px] flex-col items-center justify-center gap-1.5 rounded-lg bg-surface-elevated px-1.5 py-2 text-center shadow-sm sm:min-h-[72px]"><span className="flex h-6 w-6 items-center justify-center rounded-md bg-baby-blue text-text-primary"><Icon size={13} /></span><span className="text-[9px] font-bold text-text-secondary">{step.number} - {step.label}</span></div>;
            })}
          </div>
          <p className="mb-0 mt-2 text-center text-[9px] leading-5 text-text-muted">كل ساعة تخصصها لمشاركة مهاراتك، تمنحك رصيداً لتعلم مهارة جديدة.</p>
        </motion.div>
      </div>
    </section>
  );
}

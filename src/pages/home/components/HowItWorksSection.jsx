import { motion } from 'framer-motion';
import { ClipboardPenLine, Search, Clock3 } from 'lucide-react';

const STEPS = [
  { number: '01', title: 'شارك مهاراتك', description: 'أضف المهارات والخبرات التي تستطيع تقديمها.', icon: ClipboardPenLine, color: 'text-text-primary', bg: 'bg-baby-blue' },
  { number: '02', title: 'اكتشف ما تريد تعلمه', description: 'ابحث عن شخص يمتلك المهارة التي ترغب بتطويرها.', icon: Search, color: 'text-secondary-blue', bg: 'bg-baby-blue' },
  { number: '03', title: 'تبادل وتطوّر', description: 'تبادل وقتك وخبرتك واكسب رصيداً لتتعلم مهارات جديدة.', icon: Clock3, color: 'text-accent-orange', bg: 'bg-golden-yellow/15' },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" dir="rtl" className="bg-bg-neutral py-section-y">
      <div className="skillink-container">
        <motion.h2 initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-9 text-center font-heading text-xl font-extrabold text-text-primary sm:text-2xl">
          رحلتك في مهارة بمهارة تبدأ بثلاث خطوات
        </motion.h2>
        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          <div className="pointer-events-none absolute left-[18%] right-[18%] top-8 hidden border-t-2 border-dashed border-secondary-blue/40 md:block" />
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article key={step.number} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: index * 0.12, duration: 0.55 }} whileHover={{ y: -4 }} className="relative z-10 flex flex-col items-center text-center">
                <div className={`mb-3 flex h-16 w-16 items-center justify-center rounded-2xl ${step.bg} ${step.color}`}><Icon size={24} /></div>
                <span className={`font-heading text-2xl font-extrabold ${step.color}`}>{step.number}</span>
                <h3 className="mt-1 font-heading text-sm font-bold text-text-primary">{step.title}</h3>
                <p className="mt-2 max-w-[250px] text-xs leading-6 text-text-muted">{step.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

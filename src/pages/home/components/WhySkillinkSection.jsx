
import { motion } from 'framer-motion';
import {
  BookOpen,
  GraduationCap,
  Users,
  TrendingUp,
} from 'lucide-react';

const BENEFITS = [
  {
    title: 'تعلّم مهارات جديدة',
    icon: BookOpen,
    dark: false,
  },
  {
    title: 'تبادل المعرفة دون تكاليف مالية',
    icon: GraduationCap,
    dark: true,
  },
  {
    title: 'تطوير مهاراتك باستمرار',
    icon: TrendingUp,
    dark: true,
  },
  {
    title: 'بناء علاقات مع مجتمع متنوع.',
    icon: Users,
    dark: false,
  },
];

export default function WhySkillinkSection() {
  return (
    <section
      dir="rtl"
      className="bg-surface py-section-y"
    >
      <div
        dir="ltr"
        className="skillink-container grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12"
      >
        {/* BENEFITS - LEFT SIDE */}
        <div
          dir="ltr"
          className="order-2 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:order-1 lg:gap-4"
        >
          {BENEFITS.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -4,
                }}
                dir="rtl"
                className="flex min-h-[76px] w-full flex-row items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-elevated px-4 py-3 shadow-[0_4px_12px_rgba(27,48,82,.10)] transition-shadow duration-300 hover:shadow-md sm:min-h-[82px] sm:px-5"
              >
                {/* ICON - RIGHT */}
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    item.dark
                      ? 'bg-primary-blue text-white'
                      : 'bg-baby-blue text-primary-blue'
                  }`}
                >
                  <Icon size={18} strokeWidth={2} />
                </span>

                {/* TEXT - LEFT */}
                <span className="flex-1 text-right text-[11px] font-bold leading-6 text-text-secondary sm:text-xs">
                  {item.title}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* TITLE - RIGHT SIDE */}
        <motion.div
          initial={{
            opacity: 0,
            x: 20,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          dir="rtl"
          className="order-1 text-center lg:order-2 lg:text-right"
        >
          <span className="inline-flex items-center rounded-full bg-baby-blue px-3 py-1 text-[10px] font-bold text-secondary-blue">
            قيمنا ومميزاتنا
          </span>

          <h2 className="mt-3 font-heading text-2xl font-extrabold leading-[1.5] text-text-primary sm:text-3xl">
            لماذا تختار مهارة
            <br />
            بمهارة؟
          </h2>

          <span className="mx-auto mt-4 block h-1 w-12 rounded-full bg-golden-yellow lg:mx-0" />
        </motion.div>
      </div>
    </section>
  );
}

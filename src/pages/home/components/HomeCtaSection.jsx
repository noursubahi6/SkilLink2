
import { motion } from 'framer-motion';
import {
  Clock3,
  ArrowLeft,
  Users,
  Star,
} from 'lucide-react';

import { Link } from 'react-router-dom';
import {
  useAuthStore,
  selectIsLoggedIn,
} from '../../../store/useAuthStore';

export default function HomeCtaSection() {
  const isLoggedIn = useAuthStore(selectIsLoggedIn);

  return (
    <section
      dir="rtl"
      className="bg-bg-neutral py-section-y"
    >
      <div className="skillink-container">

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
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
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          dir="ltr"
          className="mx-auto grid w-full max-w-[1100px] grid-cols-1 items-center gap-6 rounded-[18px] bg-primary-blue p-5 text-white shadow-[0_12px_30px_rgba(11,45,122,.16)] sm:p-7 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-10 lg:p-8"
        >

          {/* GIFT CARD - LEFT SIDE */}
          <motion.div
            dir="rtl"
            animate={{
              y: [0, -4, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="order-2 mx-auto w-full max-w-[380px] rounded-[16px] border border-border-subtle/50 bg-surface-elevated p-4 text-text-primary shadow-xl sm:p-5 lg:order-1"
          >

            {/* CARD HEADER */}
            <div className="flex min-h-[36px] items-center justify-between gap-2">

              <div className="inline-flex items-center gap-1.5">
                <Star
                  size={15}
                  className="shrink-0 fill-golden-yellow text-golden-yellow"
                />

                <span className="text-[11px] font-bold text-text-primary sm:text-xs">
                  هدية انضمامك إلينا!
                </span>
              </div>

              <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-secondary-blue bg-baby-blue text-golden-yellow">
                <Clock3 size={17} />

                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-golden-yellow ring-2 ring-surface-elevated" />
              </div>

            </div>

            {/* TIME BALANCE */}
            <div className="my-5 flex items-center justify-between gap-2">

              <div className="flex items-baseline gap-1.5">
                <strong
                  dir="ltr"
                  className="font-heading text-[36px] font-extrabold leading-none tracking-tight text-text-primary sm:text-[40px]"
                >
                  02:00
                </strong>

                <span className="text-[10px] text-text-muted">
                  س/د
                </span>
              </div>

              <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-secondary-blue bg-golden-yellow/10 px-2.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-orange" />

                <span className="text-[9px] font-bold text-golden-yellow sm:text-[10px]">
                  ساعتان مجانيتان
                </span>
              </div>

            </div>

            {/* DESCRIPTION */}
            <p className="mb-4 text-[10px] leading-[1.8] text-text-muted sm:text-[11px]">
              رصيد ترحيبي بانتظارك لبدء رحلة تبادل المهارات واكتشاف مواهب جديدة.
            </p>

            {/* CARD BUTTON */}
            <Link
              to="/hours-bank"
              className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-primary-blue px-3 text-[10px] font-bold text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              اكتشف كيف تستخدم رصيدك
              <ArrowLeft size={14} />
            </Link>

          </motion.div>

          {/* TEXT CONTENT - RIGHT SIDE */}
          <div
            dir="rtl"
            className="order-1 flex flex-col items-start text-right lg:order-2"
          >

            <motion.span
              initial={{
                opacity: 0,
                y: 10,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.2,
                duration: 0.5,
              }}
              className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-bold text-golden-yellow"
            >
              <Clock3 size={13} />
              نظام قائم بساعة
            </motion.span>

            <h2 className="m-0 w-full max-w-[452px] font-heading text-[27px] font-extrabold leading-[1.4] text-white sm:text-[32px] lg:text-[36px] lg:leading-[1.375]">
              كل مهارة تمتلكها قد تكون
              <br className="hidden sm:block" />
              بداية فرصة جديدة
            </h2>

            <p className="mt-3 max-w-[440px] text-[13px] leading-[1.8] text-white/65 sm:text-sm sm:leading-6">
              انضم إلى مجتمع «مهارة بمهارة» اليوم وابدأ رحلتك التبادلية!
            </p>

            <Link
              to={isLoggedIn ? '/discover' : '/register'}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-golden-yellow px-5 text-[12px] font-extrabold text-primary-blue shadow-md transition-all duration-300 hover:-translate-y-1 hover:brightness-105 sm:px-6 sm:text-sm"
            >
              <Users size={15} />

              {isLoggedIn
                ? 'اكتشف المهارات الآن'
                : 'أنشئ حسابك وابدأ التبادل'}

              <ArrowLeft size={15} />
            </Link>

          </div>

        </motion.div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRightLeft,
  Palette,
  Code2,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import learningImage from '../../../assets/e8f3b0e7-8059-4d89-b1c6-24a9bcb36d88 1.svg';
import designImage from '../../../assets/image 10.svg';

const exchanges = [
  {
    id: 'learning',
    image: learningImage,
    title: 'تطوير التطبيقات',
    subtitle: 'تعلّم',
    icon: Code2,
    alt: 'تطوير التطبيقات والبرمجة',
  },
  {
    id: 'design',
    image: designImage,
    title: 'تصميم الهوية البصرية',
    subtitle: 'تصميم',
    icon: Palette,
    alt: 'تصميم الهوية البصرية',
  },
];

const enter = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function HeroSection() {
  const [swapped, setSwapped] = useState(false);

  const visibleExchanges = swapped
    ? [...exchanges].reverse()
    : exchanges;

  return (
    <section
      className="relative isolate overflow-hidden bg-bg-neutral"
      dir="rtl"
    >
      <div className="skillink-container relative grid grid-cols-1 items-center gap-10 pt-section-y lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
        {/* النص - الجهة اليمنى */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: { staggerChildren: 0.13 },
            },
          }}
          className="order-1 flex flex-col items-start text-right"
        >
          <motion.span
            variants={enter}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-baby-blue px-3 py-1.5 text-[11px] font-bold text-text-primary"
          >
            <span className="h-2 w-2 rounded-full bg-golden-yellow" />
            منصة تبادل المهارات والخبرات
          </motion.span>

          <motion.h1
            variants={enter}
            className="m-0 max-w-[460px] font-heading text-[27px] font-extrabold leading-[1.4] text-text-primary sm:text-[32px]"
          >
            علّمني الإنجليزية وأصمّم لك
            هويتك البصرية..
            <span className="mt-1 block text-accent-orange">
              علّم ما تتقنه، وتعلّم ما تحب!
            </span>
          </motion.h1>

          <motion.p
            variants={enter}
            className="mt-3 max-w-[440px] text-[14px] leading-[1.65] text-text-muted sm:text-[15px]"
          >
            في مجتمع مهارة بمهارة، نؤمن أن لكل شخص معرفة تستحق المشاركة
            ومهارات تستحق الاكتساب. تبادل خبراتك مع الآخرين، وكن معلماً
            ومتعلماً في مجتمع واحد.
          </motion.p>

          <motion.div
            variants={enter}
            className="mt-5 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/discover"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary-blue px-6 text-[12px] font-bold text-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              سجل وابدأ التبادل
              <ArrowLeft size={15} />
            </Link>

            <Link
              to="/skills"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-primary-blue px-6 text-[12px] font-bold text-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              اكتشف المهارات
            </Link>
          </motion.div>
        </motion.div>

        {/* الصور - الجهة اليسرى */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative order-2 mx-auto w-full max-w-[470px] lg:justify-self-start"
        >
          {/* الهالة الزرقاء الناعمة خلف الصورتين */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 -z-10 rounded-[36px] bg-gradient-to-tr from-[#DCE9FF]/60 via-[#EBF2FF]/75 to-[#D0E2FF]/50 blur-2xl"
          />

          <div
            className="relative grid grid-cols-2 items-start gap-3 sm:gap-4"
            dir="ltr"
          >
            <AnimatePresence mode="popLayout">
              {visibleExchanges.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: [0, -9, 0],
                    }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      opacity: { duration: 0.4 },
                      scale: { duration: 0.4 },
                      layout: { duration: 0.6 },
                      y: {
                        duration: index === 0 ? 4.5 : 5.2,
                        repeat: Infinity,
                        repeatType: 'loop',
                        ease: 'easeInOut',
                        delay: index * 0.7,
                      },
                    }}
                    className={`relative min-w-0 ${
                      index === 0 ? 'mt-[18px]' : 'mt-0'
                    }`}
                  >
                    {/* الصورة */}
                    <div className="overflow-hidden rounded-xl border-[3px] border-surface-elevated bg-surface-elevated shadow-[0_8px_24px_rgba(11,45,122,0.08)]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="h-[190px] w-full object-cover sm:h-[230px] lg:h-[255px]"
                      />
                    </div>

                    {/* بطاقة المهارة */}
                    <motion.div
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.25 }}
                      dir="rtl"
                      className="mt-2 flex min-h-[58px] items-center justify-between gap-2 rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 shadow-[0_4px_14px_rgba(11,45,122,0.06)]"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                            item.id === 'learning'
                              ? 'bg-[#FFF5D6] text-[#B78103]'
                              : 'bg-baby-blue text-primary-blue'
                          }`}
                        >
                          <Icon size={16} />
                        </span>

                        <div className="min-w-0">
                          <span className="block text-[9px] text-text-muted">
                            {item.subtitle}:
                          </span>

                          <span className="block truncate text-[10px] font-extrabold text-primary-blue sm:text-[11px]">
                            {item.title}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </motion.article>
                );
              })}
            </AnimatePresence>

            {/* زر تبديل الصورتين */}
            <motion.button
              type="button"
              onClick={() => setSwapped((value) => !value)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="تبديل الصورتين والمهارتين"
              className="absolute left-1/2 top-[42%] z-20 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-[3px] border-surface-elevated bg-primary-blue text-golden-yellow shadow-lg sm:h-12 sm:w-12"
            >
              <motion.span
                animate={{ rotate: swapped ? 180 : 0 }}
                transition={{ duration: 0.4 }}
              >
                <ArrowRightLeft size={21} />
              </motion.span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import {
  Palette,
  Code2,
  Megaphone,
  Languages,
  GraduationCap,
  Lightbulb,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CATEGORIES = [
  { title: 'التصميم والجرافيك ', icon: Palette },
  { title: 'البرمجة والتقنية', icon: Code2 },
  { title: 'التسويق والأعمال', icon: Megaphone },
  { title: 'اللغات والترجمة', icon: Languages },
  { title: 'التعليم والتدريب', icon: GraduationCap },
  { title: 'المهارات الشخصية', icon: Lightbulb },
];

export default function SkillsCategoriesSection() {
  return (
    <section
      id="skills-categories"
      dir="rtl"
      className="bg-surface py-section-y"
    >
      <div className="skillink-container">

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center font-heading text-xl font-extrabold leading-relaxed text-text-primary sm:text-2xl"
        >
          اكتشف مهارات جديدة وافتح لنفسك
          <br className="hidden sm:block" />
          آفاقاً مختلفة
        </motion.h2>

        {/* Categories Grid */}
        <div className="mx-auto grid max-w-[900px] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

          {CATEGORIES.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                }}
                whileHover={{ y: -4 }}
              >
                <Link
                  to="/skills"
                  dir="rtl"
                  className="flex min-h-[62px] flex-row items-center justify-between rounded-xl border border-border-subtle bg-surface-elevated px-5 py-3 text-sm font-bold text-text-secondary shadow-[0_3px_9px_rgba(27,48,82,.08)] transition hover:border-secondary-blue hover:shadow-md"
                >
                  

                  
                  {/* Icon - RIGHT */}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-baby-blue text-text-primary">
                    <Icon size={20} />
                  </span>

                  {/* Text - LEFT */}
                  <span className="flex-1 text-right">
                    {item.title}
                  </span>


                </Link>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}

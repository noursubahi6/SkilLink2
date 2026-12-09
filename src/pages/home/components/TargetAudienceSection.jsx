
import { motion } from 'framer-motion';

import businessImage from '../../../assets/أصحاب المشاريع والشركات والمؤسسات.png';
import freelancerImage from '../../../assets/المستقلون ورواد العمل الحر.svg';
import placeholderImage from '../../../assets/الشغوفون بتعلّم الهوايات الجديدة.svg';
import image4 from '../../../assets/الطلاب والخريجون الجدد.svg';
import image5n from '../../../assets/أصحاب الخبرة والمتقاعدون.svg';

const GROUPS = [
  {
    title: 'الطلاب والخريجون الجدد',
    image: image4,
  },
  {
    title: 'المستقلون ورواد العمل الحر',
    image: freelancerImage,
  },
  {
    title: 'أصحاب المشاريع والشركات والمؤسسات',
    image: businessImage,
  },
  {
    title: 'أصحاب الخبرة والمتقاعدون',
    image: image5n,
  },
  {
    title: 'الشغوفون بتعلّم الهوايات الجديدة',
    image: placeholderImage,
  },
];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: index * 0.1,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

function AudienceCard({ group, index }) {
  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -4 }}
      className="group relative h-[170px] overflow-hidden rounded-xl shadow-[0_5px_14px_rgba(11,45,122,.14)] sm:h-[180px] lg:h-[140px]"
    >
      <img
        src={group.image}
        alt={group.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#071D50]/90 via-[#071D50]/15 to-transparent" />

      {/* Card Title */}
      <h3 className="absolute bottom-3 right-3 left-3 m-0 text-right font-heading text-[11px] font-bold leading-5 text-white sm:text-xs">
        {group.title}
      </h3>
    </motion.article>
  );
}

export default function TargetAudienceSection() {
  return (
    <section
      id="target-audience"
      dir="rtl"
      className="bg-bg-neutral pb-section-y"
    >
      <div className="skillink-container">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-7 text-center"
        >
          <h2 className="m-0 font-heading text-xl font-extrabold text-text-primary sm:text-2xl">
            مجتمع يجمع أشخاصاً بطموحات وخبرات مختلفة
          </h2>

          <p className="mb-0 mt-2 text-[10px] leading-6 text-text-muted sm:text-xs">
            مهما كانت خبراتك أو اهتماماتك، هنا دائماً مكان لمشاركة وقتك
            وبناء خبراتك القادمة.
          </p>
        </motion.div>

        {/* First Row - 3 Cards */}
        <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3.5">
          {GROUPS.slice(0, 3).map((group, index) => (
            <AudienceCard
              key={group.title}
              group={group}
              index={index}
            />
          ))}
        </div>

        {/* Second Row - 2 Cards */}
        <div className="mx-auto mt-3 grid max-w-[660px] grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-3.5">
          {GROUPS.slice(3).map((group, index) => (
            <AudienceCard
              key={group.title}
              group={group}
              index={index + 3}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

import React from 'react';
import StatCard from '../../../components/ui/StatCard';

const HERO_METRICS = [
  {
    id: 'hours',
    value: '+4,800',
    label: 'ساعة معرفية تم تبادلها',
    valueColor: 'var(--primary-blue)',
  },
  {
    id: 'skills',
    value: '1,250',
    label: 'مهارة وخبرة معتمدة',
    valueColor: 'var(--golden-yellow)',
  },
  {
    id: 'cost',
    value: ' 0',
    label: 'تكلفة مالية تماماً',
    valueColor: 'var(--secondary-blue)',
  },
];

export default function HeroMetricsBar() {
  return (
    <div className="w-full max-w-[576px] pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
      {HERO_METRICS.map((item) => (
        <StatCard
          key={item.id}
          value={item.value}
          label={item.label}
          valueColor={item.valueColor}
        />
      ))}
    </div>
  );
}
import React from 'react';
import Eyebrow from '../../../components/ui/Eyebrow';
import SectionHeader from '../../../components/ui/SectionHeader';
import Button from '../../../components/ui/Button';
import SkillLinkIcon from '../../../components/ui/SkillLinkIcon';
import StatCard from '../../../components/ui/StatCard';
import HeroMetricsBar from './HeroMetricsBar';
import heroImg from '../../../assets/hero-exchange.png';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-surface-elevated border-b border-border-subtle/60 shadow-[0_14px_34px_rgba(55,48,170,0.10)] mb-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 w-[380px] h-[380px] rounded-full bg-secondary-blue/35 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 w-[400px] h-[400px] rounded-full bg-secondary-blue/35 blur-[100px]"
      />

      <div className="skillink-container relative z-10 py-10 lg:py-14">
        <div className="grid grid-cols-1 xl:grid-cols-12 items-center gap-10 xl:gap-8">

          <div className="w-full xl:col-span-7 flex flex-col items-start gap-6 py-2">
            <SectionHeader
              align="right"
              size="lg"
              eyebrow={
                <Eyebrow iconName="Code2" color="var(--primary-blue)">
                  شبكة التبادل المعرفي التكافلي الأولى عربياً
                </Eyebrow>
              }
              title={
                <>
                  علّمني الإنجليزية وأصمّم لك
                  <br />
                  هويتك البصرية..
                </>
              }
              highlightText="تبادل المهارات بلا مال!"
              highlightBlock={true}
              description="المنصة التشاركية الأولى التي تتيح لك تعلم ومشاركة المعرفة والخدمات الاحترافية دون الحاجة للنقود. كل ساعة تقدمها لتعليم غيرك تُسجّل لك كرصيد في «بنك الساعات» لتنفقها في تعلم أي مهارة ترغب بها بحرية كاملة وتكافؤ إنساني نبيل."
            />

            {/* أزرار التفاعل */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1">
              <Button
                to="/register"
                variant="primary"
                size="md"
                className="h-[44px] px-6 rounded-[10px] font-bold hover:brightness-90 hover:-translate-y-0.5 transition-all"
              >
                <span>ابدأ التبادل الآن مجاناً</span>
                <SkillLinkIcon name="ArrowLeft" size={17} strokeWidth={2.3} />
              </Button>

              <Button
                to="/skills"
                variant="primary"
                size="md"
                className="h-[44px] px-7 rounded-[10px] font-bold hover:brightness-90 hover:-translate-y-0.5 transition-all"
              >
                اكتشف المهارات
              </Button>
            </div>

            {/* كروت الإحصائيات الثلاث */}
            <HeroMetricsBar />
          </div>

          {/* النصف الأيسر: الصورة + البطاقتين السفليتين */}
          <div className="w-full xl:col-span-5 flex flex-col gap-20">
            {/* إطار الصورة */}
            <div className="w-full rounded-2xl overflow-hidden bg-surface border border-border-subtle/80 shadow-[0_12px_30px_-8px_rgba(11,45,122,0.12)]">
              <img
                src={heroImg}
                alt="تبادل المهارات والمعرفة في Skil-Link"
                className="w-full h-[300px] sm:h-[360px] object-cover"
              />
            </div>

            {/* البطاقتان أسفل الصورة باستخدام نفس كومبوننت StatCard */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <StatCard
                iconName="Gift"
                iconColor="var(--accent-orange)"
                label="رصيد ترحيبي مجاني"
                value="02:00 ساعة"
                valueColor="var(--ink-black)"
                reverseText={true}
              />

              <StatCard
                iconName="Scale"
                iconColor="var(--primary-blue)"
                label="مبدأ العدالة التامة"
                value="ساعة = ساعة"
                valueColor="var(--ink-black)"
                reverseText={true}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from './components/HeroSection';
import HowItWorksSection from './components/HowItWorksSection';
import SkillsCategoriesSection from './components/SkillsCategoriesSection';
import TimeBankSection from './components/TimeBankSection';
import TargetAudienceSection from './components/TargetAudienceSection';
import WhySkillinkSection from './components/WhySkillinkSection';
import HomeCtaSection from './components/HomeCtaSection';

export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const element = document.getElementById(hash.replace('#', ''));
    element?.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  return (
    <main className="w-full overflow-hidden " dir="rtl">
      <HeroSection />
      <HowItWorksSection />
      <SkillsCategoriesSection />
      <TimeBankSection />
      <TargetAudienceSection />
      <WhySkillinkSection />
      <HomeCtaSection />
    </main>
  );
}

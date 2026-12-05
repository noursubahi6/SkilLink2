import { useLocation } from 'react-router-dom';
import ActiveSeasonsSection from './components/ActiveSeasonsSection';
import HeroSection from './components/HeroSection';
import HomeCtaSection from './components/HomeCtaSection';
import HowItWorksSection from './components/HowItWorksSection';
import TargetAudienceSection from './components/TargetAudienceSection';
import TimeBankSection from './components/TimeBankSection';
import { useEffect } from 'react';

export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);
  return (
    <div className="w-full">
      <HeroSection />
      <TimeBankSection />
      <HowItWorksSection />
      <TargetAudienceSection />
      <ActiveSeasonsSection />
      <HomeCtaSection />
    </div>
  );
}
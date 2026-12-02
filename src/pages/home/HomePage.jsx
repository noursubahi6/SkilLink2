import ActiveSeasonsSection from './components/ActiveSeasonsSection';
import HeroSection from './components/HeroSection';
import HowItWorksSection from './components/HowItWorksSection';
import TargetAudienceSection from './components/TargetAudienceSection';
import TimeBankSection from './components/TimeBankSection';

export default function HomePage() {
  return (
    <div className="w-full">
      <HeroSection />
      <TimeBankSection />
      <HowItWorksSection />
      <TargetAudienceSection />
      <ActiveSeasonsSection />
    </div>
  );
}
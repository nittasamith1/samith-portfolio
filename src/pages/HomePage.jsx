import HeroSection from '../components/home/HeroSection';
import CapabilitiesSection from '../components/home/CapabilitiesSection';
import FeaturedProjectsSection from '../components/home/FeaturedProjectsSection';
import ConnectCTA from '../components/home/ConnectCTA';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CapabilitiesSection />
      <FeaturedProjectsSection />
      <ConnectCTA />
    </>
  );
}

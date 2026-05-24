import HeroSection from "../components/home/HeroSection";
import FeaturesSection from "../components/home/FeaturesSection";
import CTASection from "../components/home/CTASection";
import StatsSection from "../components/home/StatSection";
import usePageTitle from "../hooks/usePageTitle";

const HomePage = () => {
  usePageTitle("Home");
  return (
    <main className="w-full min-h-screen bg-background flex flex-col items-center gap-16 pb-20">
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <CTASection />
    </main>
  );
};

export default HomePage;

import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import DistributionSection from "@/components/DistributionSection";
import WhyDaisySection from "@/components/WhyDaisySection";
import PlatformMarquee from "@/components/PlatformMarquee";
import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <DistributionSection />
      <WhyDaisySection />
      <PlatformMarquee />
      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;

import Navbar from "@/components/ui/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import StatsSection from "@/components/landing/StatsSection";
import UniversesSection from "@/components/landing/UniversesSection";
import StepsSection from "@/components/landing/StepsSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <UniversesSection />
      <StepsSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </main>
  );
}

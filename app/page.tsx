import { BottomCtaSection } from "@/components/landing/bottom-cta-section";
import { FeatureIntroSection } from "@/components/landing/feature-intro-section";
import { HeroSection } from "@/components/landing/hero-section";
import { MotivationSection } from "@/components/landing/motivation-section";
import { WatermarkBackground } from "@/components/landing/watermark-background";
import { Footer } from "@/components/layout/footer";
import { TopNavbar } from "@/components/layout/top-navbar";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-white text-balingo-ink">
      <div className="relative">
        <WatermarkBackground />
        <TopNavbar />
        <main className="relative z-10">
          <HeroSection />
          <FeatureIntroSection />
          <MotivationSection />
          <BottomCtaSection />
        </main>
      </div>
      <Footer />
    </div>
  );
}

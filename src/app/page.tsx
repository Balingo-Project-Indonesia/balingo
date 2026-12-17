import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { LoginHandoff, NavbarLoginButton } from "@/components/login-handoff";
import { BenefitsSection } from "@/components/sections/benefits-section";
import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { MotivationSection } from "@/components/sections/motivation-section";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col overflow-x-clip bg-[url(/assets/backgrounds/background-balingo.webp)] bg-size-[1452px_auto] bg-top bg-repeat">
      <LoginHandoff>
        <Navbar sticky action={<NavbarLoginButton />} />
        <main className="flex-1">
          <HeroSection />
          <BenefitsSection />
          <MotivationSection />
          <CtaSection />
        </main>
      </LoginHandoff>
      <Footer />
    </div>
  );
}

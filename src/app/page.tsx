import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { CredentialsSection } from "@/components/sections/credentials-section";
import { DifferentiatorsSection } from "@/components/sections/differentiators-section";
import { EducationSection } from "@/components/sections/education-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { FaqSection } from "@/components/sections/faq-section";
import { Footer } from "@/components/site/footer";
import { MobileContactFab } from "@/components/site/mobile-contact-fab";
import { HeroSection } from "@/components/sections/hero-section";
import { Navbar } from "@/components/site/navbar";
import { ServicesSection } from "@/components/sections/services-section";

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <CredentialsSection />
      <ServicesSection />
      <ExperienceSection />
      <DifferentiatorsSection />
      <EducationSection />
      <FaqSection />
      <ContactSection />
      <Footer />
      <MobileContactFab />
    </main>
  );
}

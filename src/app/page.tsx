import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import HeroSection from "@/components/HeroSection";
import InstagramSection from "@/components/InstagramSection";
import ServicesSection from "@/components/ServicesSection";


export default function Home() {
  return (
    <main className="overflow-hidden">
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <InstagramSection />
      <ContactSection />
    </main>
  );
}

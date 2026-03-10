import Hero from "@/components/sections/Hero";
import ImpactSection from "@/components/sections/ImpactSection";
import AboutSection from "@/components/sections/AboutSection";
import SuccessStoriesSection from "@/components/sections/SuccessStoriesSection";
import FaqsSection from "@/components/sections/FaqsSection";
import AboutSnippet from "@/components/sections/AboutSnippet";
import Testimonials from "@/components/sections/Testimonials";
import MarqueeBanner from "@/components/sections/MarqueeBanner";
import ServicesSection from "@/components/sections/ServicesSection";
import BlogSection from "@/components/sections/BlogSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col w-full bg-white">
      <Hero />
      <ImpactSection />
      <AboutSection />
      <ServicesSection />
      <Testimonials />
      <BlogSection />
      <FaqsSection />
      <ContactSection />
    </main>
  );
}

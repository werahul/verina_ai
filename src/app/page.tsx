import Hero from "@/components/landing/Hero";
import ProblemArea from "@/components/landing/ProblemArea";
import HowItWorks from "@/components/landing/HowItWorks";
import FeaturesGrid from "@/components/landing/FeaturesGrid";
import Transformation from "@/components/landing/Transformation";
import Testimonials from "@/components/landing/Testimonials";
import CTASection from "@/components/landing/CTASection";
import Vision from "@/components/landing/Vision";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ProblemArea />
      <HowItWorks />
      <FeaturesGrid />
      <Vision />
      <Transformation />
      <Testimonials />
      <CTASection />
    </main>
  );
}

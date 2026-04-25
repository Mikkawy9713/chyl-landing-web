import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FloatingShapes from "@/components/FloatingShapes";
import HowItWorks from "@/components/HowItWorks";
import { TraineeFeatures, CoachFeatures } from "@/components/Features";
import PackagePlanning from "@/components/PackagePlanning";
import MealWorkoutShowcase from "@/components/MealWorkoutShowcase";
import ProgressTracking from "@/components/ProgressTracking";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#080a0f] relative">
      <FloatingShapes />
      <Navbar />
      <main className="flex flex-col">
        <Hero />
        <HowItWorks />
        <TraineeFeatures />
        <CoachFeatures />
        <PackagePlanning />
        <MealWorkoutShowcase />
        <ProgressTracking />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

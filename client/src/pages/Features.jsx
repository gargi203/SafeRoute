import Navbar from "../components/Navbar";
import FeaturesGrid from "../components/FeaturesGrid";
import HowItWorks from "../components/HowItWorks";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-bg text-white">

      <Navbar />

      <FeaturesGrid />

      <HowItWorks />

      <CTASection />

      <Footer />

    </main>
  );
}
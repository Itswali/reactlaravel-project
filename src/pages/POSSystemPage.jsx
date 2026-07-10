// import Navbar from "./components/Navbar";
import Hero from "../Components/pos/Hero";
import TrustStats from "../Components/pos/TrustStats";
import KeyFeatures from "../Components/pos/KeyFeatures";
import GrowthFeatures from "../Components/pos/GrowthFeatures";
import WhyChooseUs from "../Components/pos/WhyChooseUs";
import Testimonials from "../Components/pos/Testimonials";
import CTASection from "../Components/pos/CTASection";
// import Footer from "./components/Footer";

export default function POSSystemPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* <Navbar /> */}
      <main>
        <Hero />
        <TrustStats />
        <KeyFeatures />
        <GrowthFeatures />
        <WhyChooseUs />
        <Testimonials />
        <CTASection />
      </main>
      {/* <Footer /> */}
    </div>
  );
}

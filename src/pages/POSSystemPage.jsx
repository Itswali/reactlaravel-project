// src/pages/POSSystemPage.jsx
import './LMS.css';

import Hero from "../Components/pos/Hero";
import TrustStats from "../Components/pos/TrustStats";
import KeyFeatures from "../Components/pos/KeyFeatures";
import GrowthFeatures from "../Components/pos/GrowthFeatures";
import WhyChooseUs from "../Components/pos/WhyChooseUs";
import Testimonials from "../Components/lms/Testimonials";
import CTASection from "../Components/pos/CTASection";
import ScrollReveal from "../Components/lms/ScrollReveal";

export default function POSSystemPage() {
  return (
    <div className="pos-page min-h-screen overflow-x-hidden text-slate-900 selection:bg-indigo-100">
      {/* <Navbar /> */}
      <main>
        <Hero />
        <ScrollReveal><TrustStats /></ScrollReveal>
        <ScrollReveal><KeyFeatures /></ScrollReveal>
        <ScrollReveal><GrowthFeatures /></ScrollReveal>
        <ScrollReveal><WhyChooseUs /></ScrollReveal>
        <ScrollReveal><Testimonials /></ScrollReveal>
        <ScrollReveal><CTASection /></ScrollReveal>
      </main>
      {/* <Footer /> */}
    </div>
  );
}

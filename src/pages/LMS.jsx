import './LMS.css'

import Header from '../components/lms/Header'
import Hero from '../components/lms/Hero'
import KeyFeatures from '../components/lms/KeyFeatures'
import FeatureGrid from '../components/lms/FeatureGrid'
import Stats from '../components/lms/Stats'
import WhyChooseUs from '../components/lms/WhyChooseUs'
import Testimonials from '../components/lms/Testimonials'
import CTA from '../components/lms/CTA'
import Footer from '../components/lms/Footer'
import ScrollReveal from "../components/lms/ScrollReveal";

export default function LMS() {
  return (
    <div className="lms-page">
      {/* <Header /> */}
     <Hero />

  <ScrollReveal>
    <FeatureGrid />
  </ScrollReveal>

  <ScrollReveal>
    <Stats />
  </ScrollReveal>

  <ScrollReveal>
    <WhyChooseUs />
  </ScrollReveal>

  <ScrollReveal>
    <KeyFeatures />
  </ScrollReveal>

  <ScrollReveal>
    <Testimonials />
  </ScrollReveal>

  <ScrollReveal>
    <CTA />
  </ScrollReveal>
      {/* <Footer /> */}
    </div>
  )
}

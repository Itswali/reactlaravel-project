import './LMS.css'

import Header from '../Components/lms/Header'
import Hero from '../Components/lms/Hero'
import KeyFeatures from '../Components/lms/KeyFeatures'
import FeatureGrid from '../Components/lms/FeatureGrid'
import Stats from '../Components/lms/Stats'
import WhyChooseUs from '../Components/lms/WhyChooseUs'
import Testimonials from '../Components/lms/Testimonials'
import CTA from '../Components/lms/CTA'
import Footer from '../Components/lms/Footer'
import ScrollReveal from "../Components/lms/ScrollReveal";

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

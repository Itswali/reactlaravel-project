import './LMS.css'
import Hero from '../components/lms/Hero'
import KeyFeatures from '../components/lms/KeyFeatures'
// ...other lms components

export default function LMS() {
  return (
    <div className="lms-page">
      <Hero />
      <KeyFeatures />
      {/* ...rest */}
    </div>
  )
}

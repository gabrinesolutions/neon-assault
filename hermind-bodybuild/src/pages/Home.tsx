import Hero from '../components/landing/Hero'
import About from '../components/landing/About'
import Services from '../components/landing/Services'
import CTASection from '../components/landing/CTASection'
import Testimonials from '../components/landing/Testimonials'
import Contact from '../components/landing/Contact'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <CTASection />
      <Testimonials />
      <Contact />
    </main>
  )
}

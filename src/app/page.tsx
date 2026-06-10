import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { TrustBar } from '@/components/sections/TrustBar'
import { About } from '@/components/sections/About'
import { Services } from '@/components/sections/Services'
import { Doctors } from '@/components/sections/Doctors'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Appointment } from '@/components/sections/Appointment'
import { Articles } from '@/components/sections/Articles'
import { Testimonials } from '@/components/sections/Testimonials'
import { Contact } from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Doctors />
        <HowItWorks />
        <Appointment />
        <Articles />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

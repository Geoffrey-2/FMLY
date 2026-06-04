import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import VideoSection from '@/components/sections/VideoSection'
import EmpathySection from '@/components/sections/EmpathySection'
import WhatYouGetSection from '@/components/sections/WhatYouGetSection'
import WhoForSection from '@/components/sections/WhoForSection'
import ProcessSection from '@/components/sections/ProcessSection'
import ResultsSection from '@/components/sections/ResultsSection'
import TestimonialBand from '@/components/sections/TestimonialBand'
import FaqSection from '@/components/sections/FaqSection'
import AboutSection from '@/components/sections/AboutSection'
import FinalCtaSection from '@/components/sections/FinalCtaSection'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <VideoSection />
        <EmpathySection />
        <WhatYouGetSection />
        <WhoForSection />
        <ProcessSection />
        <ResultsSection />
        <TestimonialBand />
        <FaqSection />
        <AboutSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  )
}

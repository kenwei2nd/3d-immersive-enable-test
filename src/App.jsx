import { useEffect } from 'react'
import Lenis from 'lenis'
import { syncWithLenis } from '@animations/gsap.config'
import { useCursorPosition } from '@hooks/useCursorPosition'

import SceneRoot from '@components/canvas/SceneRoot'
import Nav from '@components/ui/Nav'
import CustomCursor from '@components/ui/CustomCursor'
import NoiseOverlay from '@components/ui/NoiseOverlay'
import Loader from '@components/ui/Loader'

import HeroSection from '@components/sections/Hero/HeroSection'
import ServicesSection from '@components/sections/Services/ServicesSection'
import WorkSection from '@components/sections/Work/WorkSection'
import ProcessSection from '@components/sections/Process/ProcessSection'
import AboutSection from '@components/sections/About/AboutSection'
import ContactSection from '@components/sections/Contact/ContactSection'

export default function App() {
  useCursorPosition()

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    syncWithLenis(lenis)
    return () => lenis.destroy()
  }, [])

  return (
    <>
      <Loader />
      <Nav />
      <CustomCursor />
      <NoiseOverlay />
      <SceneRoot />
      <main>
        <HeroSection />
        <ServicesSection />
        <WorkSection />
        <ProcessSection />
        <AboutSection />
        <ContactSection />
      </main>
    </>
  )
}

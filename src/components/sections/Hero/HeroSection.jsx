import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@animations/gsap.config'
import useScrollStore from '@store/useScrollStore'
import styles from './HeroSection.module.css'

export default function HeroSection() {
  const sectionRef = useRef()
  const titleRef = useRef()
  const taglineRef = useRef()
  const ctaRef = useRef()
  const scrollHintRef = useRef()
  const setSectionProgress = useScrollStore((s) => s.setSectionProgress)

  // Intro animation
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 })
    tl.from(titleRef.current, {
      y: 60,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
    })
      .from(taglineRef.current, { y: 30, opacity: 0, duration: 0.9 }, '-=0.6')
      .from(ctaRef.current, { y: 20, opacity: 0, duration: 0.7 }, '-=0.5')
      .from(scrollHintRef.current, { opacity: 0, duration: 0.8 }, '-=0.2')
    return () => tl.kill()
  }, [])

  // Scroll progress tracking
  useEffect(() => {
    if (!sectionRef.current) return
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => setSectionProgress('hero', self.progress),
    })
    return () => st.kill()
  }, [setSectionProgress])

  return (
    <section ref={sectionRef} className={styles.hero} aria-label="Hero">
      <div className={styles.content}>
        <h1 ref={titleRef} className={`type-hero ${styles.title}`}>
          Enable
        </h1>
        <p ref={taglineRef} className={`type-heading ${styles.tagline}`}>
          We build the internet&apos;s most ambitious<br />
          3D interactive experiences.
        </p>
        <a ref={ctaRef} href="#work" className={styles.cta}>
          <span>See the Work</span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
          </svg>
        </a>
      </div>
      <div ref={scrollHintRef} className={styles.scrollHint}>
        <span className="type-label">Scroll to enter</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}

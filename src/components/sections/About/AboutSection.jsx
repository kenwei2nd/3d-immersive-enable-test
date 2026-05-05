import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@animations/gsap.config'
import useScrollStore from '@store/useScrollStore'
import styles from './AboutSection.module.css'

const SPECIALISMS = ['WebGL / Three.js', 'React / Next.js', 'GLSL Shaders', 'Technical SEO', 'Performance Engineering', '3D Asset Pipeline']

export default function AboutSection() {
  const sectionRef = useRef()
  const setSectionProgress = useScrollStore((s) => s.setSectionProgress)

  useEffect(() => {
    if (!sectionRef.current) return
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => setSectionProgress('about', self.progress),
    })

    gsap.from(sectionRef.current.querySelectorAll('[data-animate]'), {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
    })

    return () => st.kill()
  }, [setSectionProgress])

  return (
    <section id="about" ref={sectionRef} className={styles.about}>
      <div className={styles.inner}>
        <div className={styles.quoteWrap} data-animate>
          <div className={styles.rule} aria-hidden="true" />
          <blockquote className={`type-section-title type-serif-italic ${styles.quote}`}>
            We don&apos;t build websites. We build the version of your brand that deserves to exist.
          </blockquote>
        </div>

        <div className={styles.body}>
          <div className={styles.copy} data-animate>
            <p className="type-body">
              Enable was founded on a single conviction: most digital experiences are forgettable because
              they were designed to be safe. Safe is indistinguishable. Indistinguishable doesn&apos;t convert.
            </p>
            <p className="type-body" style={{ marginTop: 'var(--space-3)' }}>
              We work with brands who understand that their website is not a brochure — it is a statement.
              We take on three to four new clients per quarter, and we are selective for a reason.
            </p>
          </div>

          <div className={styles.specialisms} data-animate>
            <p className="type-label" style={{ color: 'var(--color-violet)', marginBottom: 'var(--space-3)' }}>
              Our Specialisms
            </p>
            <ul className={styles.specialismList}>
              {SPECIALISMS.map((s) => (
                <li key={s} className={`type-label ${styles.specialism}`}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

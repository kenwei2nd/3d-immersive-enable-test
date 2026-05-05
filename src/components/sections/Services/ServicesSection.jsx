import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@animations/gsap.config'
import useScrollStore from '@store/useScrollStore'
import useAppStore from '@store/useAppStore'
import styles from './ServicesSection.module.css'

const SERVICES = [
  {
    number: '01',
    title: 'Immersive 3D Web',
    description:
      'We design and engineer WebGL experiences that put your audience inside your brand. Interactive product configurators, storytelling microsites, scroll-driven narratives — built to perform and engineered to convert.',
    deliverables: ['WebGL / Three.js experiences', 'Interactive product viewers', 'Scroll-driven narratives', 'AR-ready experiences'],
  },
  {
    number: '02',
    title: 'Search Architecture',
    description:
      'An extraordinary website is worthless if it can not be found. We architect search strategies that compound — technical foundations that scale, content architecture that earns authority, visibility that lasts.',
    deliverables: ['Technical SEO audits', 'Core Web Vitals optimization', 'Content architecture', 'Rank tracking & reporting'],
  },
]

const STATS = [
  { value: '240%', label: 'Avg. organic growth' },
  { value: '98', label: 'Lighthouse score avg.' },
  { value: '12', label: 'Weeks to delivery' },
]

export default function ServicesSection() {
  const sectionRef = useRef()
  const headingRef = useRef()
  const cardsRef = useRef([])
  const statsRef = useRef()
  const setSectionProgress = useScrollStore((s) => s.setSectionProgress)
  const setHovering = useAppStore((s) => s.setHoveringInteractive)

  useEffect(() => {
    if (!sectionRef.current) return

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => setSectionProgress('services', self.progress),
    })

    gsap.from(headingRef.current, {
      y: 40,
      opacity: 0,
      duration: 1,
      scrollTrigger: { trigger: headingRef.current, start: 'top 80%' },
    })

    cardsRef.current.forEach((card, i) => {
      if (!card) return
      gsap.from(card, {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: i * 0.15,
        scrollTrigger: { trigger: card, start: 'top 85%' },
      })
    })

    gsap.from(statsRef.current?.children, {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      scrollTrigger: { trigger: statsRef.current, start: 'top 85%' },
    })
  }, [setSectionProgress])

  return (
    <section id="services" ref={sectionRef} className={styles.services}>
      <div className={styles.inner}>
        <p className={`type-label ${styles.sectionLabel}`}>What We Build</p>
        <h2 ref={headingRef} className={`type-section-title ${styles.heading}`}>
          Two disciplines.<br />One outcome.
        </h2>

        <div className={styles.grid}>
          {SERVICES.map((s, i) => (
            <article
              key={s.number}
              ref={(el) => (cardsRef.current[i] = el)}
              className={styles.card}
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
            >
              <span className={`type-label ${styles.cardNumber}`}>{s.number}</span>
              <h3 className={`type-heading ${styles.cardTitle}`}>{s.title}</h3>
              <p className={`type-body ${styles.cardBody}`}>{s.description}</p>
              <ul className={styles.deliverables}>
                {s.deliverables.map((d) => (
                  <li key={d} className={`type-label ${styles.deliverable}`}>
                    <span className={styles.dot} /> {d}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div ref={statsRef} className={styles.stats}>
          {STATS.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={`type-stat`}>{s.value}</span>
              <span className={`type-label`}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

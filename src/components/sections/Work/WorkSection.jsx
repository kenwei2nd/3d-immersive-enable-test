import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@animations/gsap.config'
import useScrollStore from '@store/useScrollStore'
import useAppStore from '@store/useAppStore'
import styles from './WorkSection.module.css'

const PROJECTS = [
  { number: '01', title: 'Helix Studio', category: '3D Brand Experience', year: '2025' },
  { number: '02', title: 'Vertex Labs', category: 'Interactive Product Configurator', year: '2025' },
  { number: '03', title: 'Prism Digital', category: 'Scroll-Driven Narrative', year: '2024' },
  { number: '04', title: 'Nova Systems', category: 'WebGL Data Visualization', year: '2024' },
  { number: '05', title: 'Arc Creative', category: 'Immersive Portfolio', year: '2024' },
]

export default function WorkSection() {
  const sectionRef = useRef()
  const setSectionProgress = useScrollStore((s) => s.setSectionProgress)
  const setHovering = useAppStore((s) => s.setHoveringInteractive)

  useEffect(() => {
    if (!sectionRef.current) return
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => setSectionProgress('work', self.progress),
    })

    gsap.from(sectionRef.current.querySelectorAll('[data-animate]'), {
      y: 30,
      opacity: 0,
      stagger: 0.08,
      duration: 0.8,
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
    })

    return () => st.kill()
  }, [setSectionProgress])

  return (
    <section id="work" ref={sectionRef} className={styles.work}>
      <div className={styles.header}>
        <p className={`type-label ${styles.label}`} data-animate>Selected Work</p>
        <h2 className={`type-section-title`} data-animate>
          Recent Projects
        </h2>
      </div>

      <ul className={styles.list}>
        {PROJECTS.map((p, i) => (
          <li key={p.number} className={styles.item} data-animate>
            <button
              className={styles.projectBtn}
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
            >
              <span className={`type-label ${styles.num}`}>{p.number}</span>
              <span className={`type-heading ${styles.title}`}>{p.title}</span>
              <span className={`type-label ${styles.category}`}>{p.category}</span>
              <span className={`type-label ${styles.year}`}>{p.year}</span>
              <span className={styles.arrow}>→</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

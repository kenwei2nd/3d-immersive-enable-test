import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@animations/gsap.config'
import useScrollStore from '@store/useScrollStore'
import styles from './ProcessSection.module.css'

const STEPS = [
  { num: '01', title: 'Discovery', desc: 'Stakeholder interviews, competitive audit, technical constraints mapping. We understand before we design.' },
  { num: '02', title: 'Strategy', desc: 'Content architecture, interaction design, 3D concept development. Everything is intentional.' },
  { num: '03', title: 'Production', desc: 'Design system, asset pipeline, parallel development. Speed without compromise.' },
  { num: '04', title: 'Refinement', desc: 'Performance optimization, device testing, content QA. We ship nothing that is not perfect.' },
  { num: '05', title: 'Launch + SEO', desc: 'Deployment, SEO implementation, analytics setup. Your audience finds you from day one.' },
]

export default function ProcessSection() {
  const sectionRef = useRef()
  const setSectionProgress = useScrollStore((s) => s.setSectionProgress)

  useEffect(() => {
    if (!sectionRef.current) return
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => setSectionProgress('process', self.progress),
    })

    sectionRef.current.querySelectorAll('[data-step]').forEach((el, i) => {
      gsap.from(el, {
        x: -30,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.1,
        scrollTrigger: { trigger: el, start: 'top 85%' },
      })
    })

    return () => st.kill()
  }, [setSectionProgress])

  return (
    <section id="process" ref={sectionRef} className={styles.process}>
      <div className={styles.inner}>
        <p className={`type-label ${styles.label}`}>How We Work</p>
        <h2 className={`type-section-title ${styles.heading}`}>
          Five steps.<br />Zero guesswork.
        </h2>

        <ol className={styles.steps} role="list">
          {STEPS.map((s) => (
            <li key={s.num} data-step className={styles.step}>
              <span className={`type-label ${styles.stepNum}`}>{s.num}</span>
              <div className={styles.stepContent}>
                <h3 className={`type-heading ${styles.stepTitle}`}>{s.title}</h3>
                <p className={`type-body`}>{s.desc}</p>
              </div>
              <div className={styles.stepLine} aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

import { useRef, useEffect, useState } from 'react'
import { gsap, ScrollTrigger } from '@animations/gsap.config'
import useScrollStore from '@store/useScrollStore'
import useAppStore from '@store/useAppStore'
import styles from './ContactSection.module.css'

export default function ContactSection() {
  const sectionRef = useRef()
  const formRef = useRef()
  const [submitted, setSubmitted] = useState(false)
  const setSectionProgress = useScrollStore((s) => s.setSectionProgress)
  const setHovering = useAppStore((s) => s.setHoveringInteractive)

  useEffect(() => {
    if (!sectionRef.current) return
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => setSectionProgress('contact', self.progress),
    })

    gsap.from(sectionRef.current.querySelectorAll('[data-animate]'), {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
    })

    return () => st.kill()
  }, [setSectionProgress])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" ref={sectionRef} className={styles.contact}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <p className={`type-label ${styles.label}`} data-animate>Start a Project</p>
          <h2 className={`type-section-title ${styles.heading}`} data-animate>
            Let&apos;s build something extraordinary.
          </h2>
          <p className={`type-body ${styles.subline}`} data-animate>
            We take on three to four new clients per quarter.
          </p>

          {!submitted ? (
            <form ref={formRef} className={styles.form} onSubmit={handleSubmit} data-animate>
              <div className={styles.field}>
                <input
                  type="text"
                  name="name"
                  placeholder="Full name"
                  required
                  className={styles.input}
                  onFocus={() => setHovering(true)}
                  onBlur={() => setHovering(false)}
                />
              </div>
              <div className={styles.field}>
                <input
                  type="text"
                  name="company"
                  placeholder="Company"
                  className={styles.input}
                  onFocus={() => setHovering(true)}
                  onBlur={() => setHovering(false)}
                />
              </div>
              <div className={styles.field}>
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  required
                  className={styles.input}
                  onFocus={() => setHovering(true)}
                  onBlur={() => setHovering(false)}
                />
              </div>
              <div className={styles.field}>
                <textarea
                  name="project"
                  placeholder="Tell us about your project"
                  rows="4"
                  className={styles.textarea}
                  onFocus={() => setHovering(true)}
                  onBlur={() => setHovering(false)}
                />
              </div>
              <button
                type="submit"
                className={styles.submit}
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
              >
                Send Message
              </button>
            </form>
          ) : (
            <div className={styles.confirmation} data-animate>
              <span className={`type-label`} style={{ color: 'var(--color-violet)' }}>
                Message received
              </span>
              <p className={`type-heading`} style={{ marginTop: 'var(--space-2)' }}>
                We&apos;ll be in touch within 48 hours.
              </p>
            </div>
          )}
        </div>

        <div className={styles.info} data-animate>
          <div className={styles.infoBlock}>
            <p className="type-label" style={{ color: 'var(--color-violet)' }}>Email</p>
            <a
              href="mailto:hello@enableagency.com"
              className={`type-body ${styles.infoLink}`}
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
            >
              hello@enableagency.com
            </a>
          </div>
          <div className={styles.infoBlock}>
            <p className="type-label" style={{ color: 'var(--color-violet)' }}>Based in</p>
            <p className="type-body">Global — Remote-first</p>
          </div>
          <div className={styles.infoBlock}>
            <p className="type-label" style={{ color: 'var(--color-violet)' }}>Availability</p>
            <p className="type-body">Q3 2025 — Limited spots</p>
          </div>
        </div>
      </div>
    </section>
  )
}

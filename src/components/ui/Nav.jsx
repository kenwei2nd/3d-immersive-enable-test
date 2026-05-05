import { useEffect, useRef } from 'react'
import { gsap } from '@animations/gsap.config'
import useAppStore from '@store/useAppStore'
import styles from './Nav.module.css'

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const navRef = useRef()
  const activeSection = useAppStore((s) => s.activeSection)
  const setHovering = useAppStore((s) => s.setHoveringInteractive)

  useEffect(() => {
    gsap.from(navRef.current, { y: -20, opacity: 0, duration: 1, delay: 1.2, ease: 'power3.out' })
  }, [])

  return (
    <nav ref={navRef} className={styles.nav} aria-label="Main navigation">
      <a
        href="#"
        className={styles.logo}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        Enable
      </a>

      <ul className={styles.links} role="list">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              className={styles.link}
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className={styles.navCta}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        Start a Project
      </a>
    </nav>
  )
}

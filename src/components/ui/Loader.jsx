import { useEffect, useRef } from 'react'
import { gsap } from '@animations/gsap.config'
import useAppStore from '@store/useAppStore'
import styles from './Loader.module.css'

export default function Loader() {
  const ref = useRef()
  const barRef = useRef()
  const isLoaded = useAppStore((s) => s.isLoaded)
  const setLoaded = useAppStore((s) => s.setLoaded)

  useEffect(() => {
    // Simulate asset loading — in production, tie to actual asset loads
    const tl = gsap.timeline()
    tl.to(barRef.current, { scaleX: 1, duration: 1.5, ease: 'power2.inOut' })
      .call(() => setLoaded(true))
      .to(ref.current, { opacity: 0, duration: 0.6, ease: 'power2.out' })
      .set(ref.current, { display: 'none' })
    return () => tl.kill()
  }, [setLoaded])

  return (
    <div ref={ref} className={styles.loader} aria-label="Loading" role="status">
      <span className={styles.wordmark}>Enable</span>
      <div className={styles.track}>
        <div ref={barRef} className={styles.bar} />
      </div>
    </div>
  )
}

import { useEffect, useRef } from 'react'
import useScrollStore from '@store/useScrollStore'

export const useScrollProgress = (sectionKey, triggerRef) => {
  const setSectionProgress = useScrollStore((s) => s.setSectionProgress)

  useEffect(() => {
    if (!triggerRef?.current) return
    const el = triggerRef.current

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        const update = () => {
          const rect = el.getBoundingClientRect()
          const progress = clamp01(-rect.top / (rect.height - window.innerHeight))
          setSectionProgress(sectionKey, progress)
        }
        window.addEventListener('scroll', update, { passive: true })
        return () => window.removeEventListener('scroll', update)
      },
      { threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [sectionKey, triggerRef, setSectionProgress])
}

const clamp01 = (v) => Math.min(Math.max(v, 0), 1)

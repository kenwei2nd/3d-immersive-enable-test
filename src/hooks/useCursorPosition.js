import { useEffect } from 'react'
import useAppStore from '@store/useAppStore'

export const useCursorPosition = () => {
  const setCursor = useAppStore((s) => s.setCursor)

  useEffect(() => {
    const handler = (e) => setCursor(e.clientX, e.clientY)
    window.addEventListener('mousemove', handler, { passive: true })
    return () => window.removeEventListener('mousemove', handler)
  }, [setCursor])
}

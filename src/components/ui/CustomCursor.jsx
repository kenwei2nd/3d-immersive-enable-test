import { useRef, useEffect } from 'react'
import useAppStore from '@store/useAppStore'
import styles from './CustomCursor.module.css'

export default function CustomCursor() {
  const outerRef = useRef()
  const innerRef = useRef()
  const posRef = useRef({ x: -100, y: -100 })
  const targetRef = useRef({ x: -100, y: -100 })
  const isHovering = useAppStore((s) => s.isHoveringInteractive)

  useEffect(() => {
    const move = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
      if (innerRef.current) {
        innerRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      }
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [])

  useEffect(() => {
    let raf
    const loop = () => {
      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.12
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.12
      if (outerRef.current) {
        outerRef.current.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px)`
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <>
      <div
        ref={outerRef}
        className={`${styles.outer} ${isHovering ? styles.hovering : ''}`}
      />
      <div ref={innerRef} className={styles.inner} />
    </>
  )
}

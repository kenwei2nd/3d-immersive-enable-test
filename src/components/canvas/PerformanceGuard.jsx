import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import useAppStore from '@store/useAppStore'

export default function PerformanceGuard() {
  const setQuality = useAppStore((s) => s.setQuality)
  const samples = useRef([])
  const done = useRef(false)

  useFrame((_, delta) => {
    if (done.current) return
    samples.current.push(delta * 1000)
    if (samples.current.length >= 20) {
      done.current = true
      const avg = samples.current.reduce((a, b) => a + b, 0) / samples.current.length
      if (avg > 25) setQuality('low')
      else if (avg > 18) setQuality('medium')
      else setQuality('high')
    }
  })

  return null
}

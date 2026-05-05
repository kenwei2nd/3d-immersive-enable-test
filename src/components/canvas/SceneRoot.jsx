import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import useAppStore from '@store/useAppStore'

import GlobalCamera from './GlobalCamera'
import GlobalLights from './GlobalLights'
import PostProcessing from './PostProcessing'
import PerformanceGuard from './PerformanceGuard'

import TunnelScene from '@components/sections/Hero/TunnelScene'
import ServicesScene from '@components/sections/Services/ServicesScene'
import WorkScene from '@components/sections/Work/WorkScene'
import ProcessScene from '@components/sections/Process/ProcessScene'
import AboutScene from '@components/sections/About/AboutScene'
import ContactScene from '@components/sections/Contact/ContactScene'

export default function SceneRoot() {
  const quality = useAppStore((s) => s.quality)
  const dpr = quality === 'high' ? [1, 2] : quality === 'medium' ? [1, 1.5] : [1, 1]

  return (
    <Canvas
      dpr={dpr}
      camera={{ fov: 60, near: 0.1, far: 200, position: [0, 0, 10] }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
    >
      <color attach="background" args={['#050508']} />
      <fog attach="fog" args={['#050508', 30, 120]} />

      <PerformanceGuard />
      <GlobalCamera />
      <GlobalLights />

      <Suspense fallback={null}>
        <TunnelScene />
        <ServicesScene />
        <WorkScene />
        <ProcessScene />
        <AboutScene />
        <ContactScene />
      </Suspense>

      <PostProcessing />
    </Canvas>
  )
}

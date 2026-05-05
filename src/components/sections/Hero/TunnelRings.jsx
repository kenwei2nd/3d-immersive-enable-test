import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import tunnelVert from '@shaders/tunnel/tunnel.vert'
import tunnelFrag from '@shaders/tunnel/tunnel.frag'
import useScrollStore from '@store/useScrollStore'

const RING_COUNT = 45
const RING_SPACING = 4
const VIOLET = new THREE.Color('#7B2FFF')
const MAGENTA = new THREE.Color('#FF2D78')

export default function TunnelRings() {
  const meshRef = useRef()
  const materialRef = useRef()
  const scrollProgress = useScrollStore((s) => s.sectionProgress.hero)

  const geometry = useMemo(() => new THREE.TorusGeometry(2.5, 0.04, 8, 80), [])

  const { phases, opacities } = useMemo(() => {
    const phases = new Float32Array(RING_COUNT)
    const opacities = new Float32Array(RING_COUNT)
    for (let i = 0; i < RING_COUNT; i++) {
      phases[i] = (i / RING_COUNT) * Math.PI * 2
      opacities[i] = 0 // start invisible, intro animation sets them
    }
    return { phases, opacities }
  }, [])

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: tunnelVert,
        fragmentShader: tunnelFrag,
        uniforms: {
          uTime: { value: 0 },
          uPhase: { value: 0 },
          uOpacity: { value: 1 },
          uPulseAmp: { value: 0.015 },
          uColorA: { value: VIOLET },
          uColorB: { value: MAGENTA },
          uGlow: { value: 2.5 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    []
  )

  const rings = useMemo(() => {
    const arr = []
    for (let i = 0; i < RING_COUNT; i++) {
      const m = material.clone()
      m.uniforms.uPhase.value = phases[i]
      arr.push(m)
    }
    return arr
  }, [material, phases])

  useFrame(({ clock, camera }) => {
    const t = clock.getElapsedTime()
    rings.forEach((m, i) => {
      m.uniforms.uTime.value = t
      // Fade out only rings the camera has already passed (behind it)
      const ringZ = -i * RING_SPACING
      const distAhead = camera.position.z - ringZ
      // distAhead > 0 = ring ahead of camera (visible)
      // distAhead < 0 = ring behind camera (fade out)
      const opacity = distAhead < -3 ? 0 : distAhead < 0 ? 1 + distAhead / 3 : 1
      m.uniforms.uOpacity.value = opacity
    })
  })

  return (
    <group>
      {rings.map((mat, i) => (
        <mesh
          key={i}
          geometry={geometry}
          material={mat}
          position={[0, 0, -i * RING_SPACING]}
          rotation={[Math.PI / 2, 0, (i * Math.PI) / 12]}
        />
      ))}
    </group>
  )
}

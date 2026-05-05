import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import useScrollStore from '@store/useScrollStore'
import useAppStore from '@store/useAppStore'
import { damp } from '@utils/math'
import TunnelRings from './TunnelRings'
import particlesVert from '@shaders/particles/particles.vert'
import particlesFrag from '@shaders/particles/particles.frag'

const PARTICLE_COUNT = 4000
const VIOLET = new THREE.Color('#7B2FFF')
const MAGENTA = new THREE.Color('#FF2D78')

function TunnelParticles() {
  const matRef = useRef()

  const { positions, phases, radii } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const phases = new Float32Array(PARTICLE_COUNT)
    const radii = new Float32Array(PARTICLE_COUNT)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 3 + Math.random() * 6
      const z = (Math.random() - 0.5) * 100
      positions[i * 3] = Math.cos(angle) * radius
      positions[i * 3 + 1] = Math.sin(angle) * radius
      positions[i * 3 + 2] = z
      phases[i] = Math.random() * Math.PI * 2
      radii[i] = radius
    }
    return { positions, phases, radii }
  }, [])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
    geo.setAttribute('aRadius', new THREE.BufferAttribute(radii, 1))
    return geo
  }, [positions, phases, radii])

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: particlesVert,
        fragmentShader: particlesFrag,
        uniforms: {
          uTime: { value: 0 },
          uScroll: { value: 0 },
          uSize: { value: 1.5 },
          uColorA: { value: VIOLET },
          uColorB: { value: MAGENTA },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  )

  const scrollProgress = useScrollStore((s) => s.sectionProgress.hero)

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.getElapsedTime()
    material.uniforms.uScroll.value = scrollProgress
  })

  return <points geometry={geometry} material={material} />
}

export default function TunnelScene() {
  const { camera } = useThree()
  const scrollProgress = useScrollStore((s) => s.sectionProgress.hero)
  const cursorX = useAppStore((s) => s.cursorX)
  const cursorY = useAppStore((s) => s.cursorY)
  const camZRef = useRef(10)

  // Camera path: a gentle curve through the tunnel
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 10),
        new THREE.Vector3(0.5, 0.2, -20),
        new THREE.Vector3(-0.3, -0.1, -50),
        new THREE.Vector3(0.2, 0.1, -80),
        new THREE.Vector3(0, 0, -120),
      ]),
    []
  )

  useFrame((_, delta) => {
    const t = Math.min(scrollProgress * 1.1, 1)
    const pos = curve.getPoint(t)
    const ahead = curve.getPoint(Math.min(t + 0.05, 1))

    camera.position.z = damp(camera.position.z, pos.z, 5, delta)
    camera.position.x = damp(camera.position.x, pos.x, 5, delta)
    camera.position.y = damp(camera.position.y, pos.y, 5, delta)
    // Force lookAt down the tunnel (-z direction)
    camera.lookAt(ahead.x, ahead.y, ahead.z - 10)
  })

  return (
    <group>
      {/* DEBUG: bright sphere at origin to verify canvas renders */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#FF2D78" />
      </mesh>
      <TunnelRings />
      <TunnelParticles />
    </group>
  )
}

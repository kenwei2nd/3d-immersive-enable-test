import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import useScrollStore from '@store/useScrollStore'
import { damp } from '@utils/math'

const PROJECTS = [
  { color: '#7B2FFF', label: 'Helix Studio' },
  { color: '#FF2D78', label: 'Vertex Labs' },
  { color: '#4B1FBF', label: 'Prism Digital' },
  { color: '#CC1F5F', label: 'Nova Systems' },
  { color: '#9B3FFF', label: 'Arc Creative' },
]

function ProjectCard({ index, color, label, isActive, cameraT }) {
  const meshRef = useRef()
  const angle = (index / PROJECTS.length) * Math.PI * 2
  const radius = 5
  const x = Math.cos(angle) * radius
  const z = Math.sin(angle) * radius - 50

  useFrame((_, delta) => {
    if (!meshRef.current) return
    const targetScale = isActive ? 1.05 : 0.95
    meshRef.current.scale.x = damp(meshRef.current.scale.x, targetScale, 4, delta)
    meshRef.current.scale.y = damp(meshRef.current.scale.y, targetScale, 4, delta)
    meshRef.current.rotation.y += delta * 0.05
  })

  return (
    <mesh ref={meshRef} position={[x, 0, z]}>
      <planeGeometry args={[2.5, 1.6]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} />
    </mesh>
  )
}

export default function WorkScene() {
  const progress = useScrollStore((s) => s.sectionProgress.work)
  const { camera } = useThree()
  const activeIndex = Math.round(progress * (PROJECTS.length - 1))

  useFrame((_, delta) => {
    const targetZ = -30 - progress * 20
    camera.position.z = damp(camera.position.z, targetZ, 3, delta)
  })

  return (
    <group>
      {PROJECTS.map((p, i) => (
        <ProjectCard
          key={i}
          index={i}
          color={p.color}
          label={p.label}
          isActive={i === activeIndex}
          cameraT={progress}
        />
      ))}
    </group>
  )
}

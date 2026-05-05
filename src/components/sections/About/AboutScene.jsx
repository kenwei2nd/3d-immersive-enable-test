import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { MeshTransmissionMaterial } from '@react-three/drei'
import useScrollStore from '@store/useScrollStore'
import { damp } from '@utils/math'

export default function AboutScene() {
  const meshRef = useRef()
  const groupRef = useRef()
  const progress = useScrollStore((s) => s.sectionProgress.about)
  const floatRef = useRef(0)

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime()
    floatRef.current += delta
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.12
      meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.08
    }
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.4) * 0.15
      groupRef.current.position.x = damp(groupRef.current.position.x, 3, 2, delta)
      groupRef.current.position.z = -70
    }
  })

  return (
    <group ref={groupRef} position={[5, 0, -70]}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.8, 2]} />
        <MeshTransmissionMaterial
          backside
          samples={4}
          thickness={0.3}
          roughness={0.05}
          transmission={0.95}
          ior={1.5}
          chromaticAberration={0.04}
          iridescence={0.3}
          iridescenceIOR={1.4}
          color="#7B2FFF"
        />
      </mesh>
    </group>
  )
}

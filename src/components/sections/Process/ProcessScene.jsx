import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import useScrollStore from '@store/useScrollStore'
import { lerp } from '@utils/math'

const SCATTERED = [
  [-5, 3, -60], [5, -2, -60], [-3, -3, -60], [4, 2, -60], [-1, 4, -60],
]
const ASSEMBLED = [
  [-0.5, 0.5, -55], [0.5, -0.5, -55], [0, 0, -55], [0.8, 0.8, -55], [-0.8, -0.8, -55],
]
const COLORS = ['#7B2FFF', '#FF2D78', '#4B1FBF', '#CC1F5F', '#9B3FFF']

export default function ProcessScene() {
  const refs = useRef([])
  const progress = useScrollStore((s) => s.sectionProgress.process)

  const pieces = useMemo(() => [
    { geometry: new THREE.PlaneGeometry(1.5, 1.5), wireframe: false },
    { geometry: new THREE.CylinderGeometry(0.5, 0.5, 0.1, 32), wireframe: false },
    { geometry: new THREE.OctahedronGeometry(0.6), wireframe: true },
    { geometry: new THREE.TorusGeometry(0.6, 0.08, 8, 32), wireframe: false },
    { geometry: new THREE.IcosahedronGeometry(0.5), wireframe: true },
  ], [])

  useFrame((_, delta) => {
    refs.current.forEach((mesh, i) => {
      if (!mesh) return
      const stepT = Math.min(Math.max((progress - i * 0.15) / 0.2, 0), 1)
      mesh.position.x = lerp(SCATTERED[i][0], ASSEMBLED[i][0], stepT)
      mesh.position.y = lerp(SCATTERED[i][1], ASSEMBLED[i][1], stepT)
      mesh.position.z = lerp(SCATTERED[i][2], ASSEMBLED[i][2], stepT)
      mesh.rotation.y += delta * (0.5 - i * 0.08)
    })
  })

  return (
    <group>
      {pieces.map((p, i) => (
        <mesh
          key={i}
          ref={(el) => (refs.current[i] = el)}
          geometry={p.geometry}
          position={[...SCATTERED[i]]}
        >
          <meshStandardMaterial
            color={COLORS[i]}
            emissive={COLORS[i]}
            emissiveIntensity={0.4}
            wireframe={p.wireframe}
          />
        </mesh>
      ))}
    </group>
  )
}

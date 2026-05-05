import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial } from '@react-three/drei'
import useAppStore from '@store/useAppStore'
import { damp } from '@utils/math'
import * as THREE from 'three'

export default function ContactScene() {
  const groupRef = useRef()
  const isHovering = useAppStore((s) => s.isHoveringInteractive)
  const colorRef = useRef(new THREE.Color('#7B2FFF'))
  const emissiveRef = useRef(new THREE.Color('#7B2FFF'))

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime()
    if (!groupRef.current) return

    groupRef.current.rotation.y += delta * 0.15
    groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.1
    groupRef.current.position.y = Math.sin(t * 0.4) * 0.2

    const target = isHovering ? '#FF2D78' : '#7B2FFF'
    colorRef.current.lerp(new THREE.Color(target), delta * 2)
  })

  return (
    <group ref={groupRef} position={[3, 0, -95]}>
      <mesh>
        <sphereGeometry args={[1.8, 64, 64]} />
        <MeshTransmissionMaterial
          backside
          samples={6}
          thickness={0.5}
          roughness={0.02}
          transmission={0.98}
          ior={1.5}
          chromaticAberration={0.06}
          color="#7B2FFF"
        />
      </mesh>
    </group>
  )
}

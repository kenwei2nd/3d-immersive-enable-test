import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const NODE_COUNT = 50

function NodeNetwork() {
  const meshRef = useRef()
  const groupRef = useRef()

  const { geometry, material, positions } = useMemo(() => {
    const geometry = new THREE.IcosahedronGeometry(0.06, 0)
    const material = new THREE.MeshStandardMaterial({
      color: '#7B2FFF',
      emissive: '#7B2FFF',
      emissiveIntensity: 1.0,
    })
    const positions = []
    for (let i = 0; i < NODE_COUNT; i++) {
      const side = i < NODE_COUNT / 2 ? -1 : 1
      positions.push(
        side * (1.5 + Math.random() * 3),
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 4
      )
    }
    return { geometry, material, positions }
  }, [])

  useEffect(() => {
    if (!meshRef.current) return
    const dummy = new THREE.Object3D()
    for (let i = 0; i < NODE_COUNT; i++) {
      dummy.position.set(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2])
      dummy.scale.setScalar(1)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [positions])

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.08
  })

  return (
    <group ref={groupRef} position={[0, 0, -25]}>
      <instancedMesh ref={meshRef} args={[geometry, material, NODE_COUNT]} />
    </group>
  )
}

function InfiniteGrid() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color('#7B2FFF') },
        },
        vertexShader: `
          varying vec3 vWorld;
          void main() {
            vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vWorld;
          uniform vec3 uColor;
          uniform float uTime;

          float grid(vec2 p, float size) {
            vec2 g = abs(fract(p / size - 0.5) - 0.5) / fwidth(p / size);
            return 1.0 - min(min(g.x, g.y), 1.0);
          }

          void main() {
            float g = grid(vWorld.xz, 1.0) * 0.3 + grid(vWorld.xz, 5.0) * 0.1;
            float radialFade = 1.0 - smoothstep(0.0, 30.0, length(vWorld.xz));
            float alpha = g * radialFade * 0.5;
            gl_FragColor = vec4(uColor, alpha);
          }
        `,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    []
  )

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.getElapsedTime()
  })

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, -25]} material={material}>
      <planeGeometry args={[100, 100, 1, 1]} />
    </mesh>
  )
}

export default function ServicesScene() {
  return (
    <group>
      <InfiniteGrid />
      <NodeNetwork />
    </group>
  )
}

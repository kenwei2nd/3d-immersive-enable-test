export default function GlobalLights() {
  return (
    <>
      <ambientLight intensity={0.1} color="#7B2FFF" />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.5}
        color="#F5F4FF"
      />
      <pointLight position={[-5, -3, -5]} intensity={0.8} color="#FF2D78" />
      <pointLight position={[5, 5, -10]} intensity={0.6} color="#7B2FFF" />
    </>
  )
}

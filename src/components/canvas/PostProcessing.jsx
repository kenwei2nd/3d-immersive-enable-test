import { EffectComposer, Bloom, ChromaticAberration, Vignette } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import useAppStore from '@store/useAppStore'

export default function PostProcessing() {
  const quality = useAppStore((s) => s.quality)

  if (quality === 'low') return null

  return (
    <EffectComposer>
      <Bloom
        intensity={1.8}
        luminanceThreshold={0.1}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
      {quality === 'high' && (
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={[0.0008, 0.0008]}
        />
      )}
      <Vignette
        offset={0.4}
        darkness={0.8}
        blendFunction={BlendFunction.NORMAL}
      />
    </EffectComposer>
  )
}

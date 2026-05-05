import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import glsl from 'vite-plugin-glsl'

export default defineConfig({
  plugins: [react(), glsl()],
  resolve: {
    alias: {
      '@': '/src',
      '@components': '/src/components',
      '@shaders': '/src/shaders',
      '@store': '/src/store',
      '@hooks': '/src/hooks',
      '@animations': '/src/animations',
      '@utils': '/src/utils',
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('three') || id.includes('@react-three')) return 'vendor-three'
          if (id.includes('postprocessing')) return 'vendor-postprocessing'
          if (id.includes('gsap') || id.includes('framer-motion') || id.includes('lenis')) return 'vendor-animation'
          if (id.includes('@react-spring')) return 'vendor-spring'
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) return 'vendor-react'
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
})

import { create } from 'zustand'

const useAppStore = create((set) => ({
  isLoaded: false,
  quality: 'high', // 'high' | 'medium' | 'low'
  activeSection: 'hero',
  cursorX: 0,
  cursorY: 0,
  isHoveringInteractive: false,

  setLoaded: () => set({ isLoaded: true }),
  setQuality: (quality) => set({ quality }),
  setActiveSection: (section) => set({ activeSection: section }),
  setCursor: (x, y) => set({ cursorX: x, cursorY: y }),
  setHoveringInteractive: (v) => set({ isHoveringInteractive: v }),
}))

export default useAppStore

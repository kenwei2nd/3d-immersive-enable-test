import { create } from 'zustand'

const useScrollStore = create((set) => ({
  scrollY: 0,
  scrollProgress: 0, // 0–1 overall page
  sectionProgress: {
    hero: 0,
    services: 0,
    work: 0,
    process: 0,
    about: 0,
    contact: 0,
  },

  setScrollY: (y) => set({ scrollY: y }),
  setScrollProgress: (p) => set({ scrollProgress: p }),
  setSectionProgress: (section, p) =>
    set((state) => ({
      sectionProgress: { ...state.sectionProgress, [section]: p },
    })),
}))

export default useScrollStore

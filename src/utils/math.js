export const lerp = (a, b, t) => a + (b - a) * t

export const clamp = (v, min, max) => Math.min(Math.max(v, min), max)

export const remap = (v, inMin, inMax, outMin, outMax) =>
  outMin + ((v - inMin) / (inMax - inMin)) * (outMax - outMin)

export const damp = (current, target, lambda, dt) =>
  lerp(current, target, 1 - Math.exp(-lambda * dt))

export const randomBetween = (min, max) => Math.random() * (max - min) + min

export const degToRad = (deg) => (deg * Math.PI) / 180

import * as THREE from 'three'

export const disposeObject = (obj) => {
  obj.traverse((child) => {
    if (child.geometry) child.geometry.dispose()
    if (child.material) {
      if (Array.isArray(child.material)) {
        child.material.forEach((m) => m.dispose())
      } else {
        child.material.dispose()
      }
    }
  })
}

export const hexToVec3 = (hex) => {
  const color = new THREE.Color(hex)
  return new THREE.Vector3(color.r, color.g, color.b)
}

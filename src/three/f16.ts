import * as THREE from 'three'
import { bodyGeometry, bodySeam, rod, wheel, wingGeometry, wingSeams, type Section, type Station } from './build'

/**
 * F-16A за тими самими контурами, що й креслення в `drawings/f-16a.tsx`
 * (креслення Марека Цела, CC0). Перерізи фюзеляжу між видами приблизні.
 */
const fuselage: Section[] = [
  [0, 0.02, 1.42, 1.37],
  [0.2, 0.13, 1.53, 1.29],
  [0.525, 0.257, 1.662, 1.25],
  [1.03, 0.4, 1.85, 1.225],
  [1.68, 0.514, 2.04, 1.23],
  [2.34, 0.58, 2.175, 1.25],
  [3.16, 0.67, 2.32, 1.27],
  [3.95, 0.75, 2.42, 1.27],
  [4.9, 0.81, 2.5, 1.2],
  [5.93, 0.85, 2.57, 1.1],
  [7.2, 0.87, 2.5, 0.95],
  [8.1, 0.87, 2.44, 0.86],
  [10.15, 0.83, 2.43, 0.82],
  [11.74, 0.77, 2.42, 0.87],
  [13, 0.67, 2.33, 0.99],
  [13.7, 0.61, 2.27, 1.08],
]
const intake: Section[] = [
  [3.95, 0.63, 1.24, 0.8],
  [4.6, 0.66, 1.3, 0.71],
  [5.43, 0.69, 1.4, 0.673],
  [7.21, 0.75, 1.5, 0.725],
  [8.6, 0.74, 1.5, 0.765],
  [10.15, 0.66, 1.5, 0.81],
  [11.2, 0.5, 1.4, 0.87],
]
const canopy: Section[] = [
  [2.34, 0.03, 2.19, 2.14],
  [2.6, 0.27, 2.4, 2.06],
  [2.96, 0.4, 2.6, 2.05],
  [3.5, 0.46, 2.8, 2.08],
  [4.05, 0.47, 2.886, 2.15],
  [4.87, 0.41, 2.8, 2.25],
  [5.5, 0.24, 2.66, 2.38],
  [5.93, 0.04, 2.57, 2.5],
]
const nozzle: Section[] = [
  [13.6, 0.6, 2.27, 1.08],
  [14.1, 0.54, 2.21, 1.14],
  [14.52, 0.44, 2.11, 1.22],
]
const rail: Section[] = [
  [8.18, 0.01, 1.64, 1.62],
  [8.4, 0.07, 1.7, 1.56],
  [10.92, 0.07, 1.7, 1.56],
]
const wing: Station[] = [
  { y: 1.74, z: 0.55, front: 2.3, back: 10.7, thickness: 0.2 },
  { y: 1.73, z: 0.72, front: 3.16, back: 10.7, thickness: 0.17 },
  { y: 1.72, z: 0.958, front: 4.84, back: 10.7, thickness: 0.17 },
  { y: 1.71, z: 1.215, front: 5.73, back: 10.7, thickness: 0.18 },
  { y: 1.7, z: 1.403, front: 6.8, back: 10.7, thickness: 0.17 },
  { y: 1.63, z: 4.78, front: 9.49, back: 10.7, thickness: 0.05 },
]
/** Полиця між крилом і стабілізатором. */
const shelf: Station[] = [
  { y: 1.66, z: 0.45, front: 9.3, back: 14.18, thickness: 0.4 },
  { y: 1.66, z: 1.087, front: 9.7, back: 14.18, thickness: 0.2 },
]
const tailplane: Station[] = [
  { y: 1.62, z: 1.09, front: 12.02, back: 14.51, thickness: 0.12 },
  { y: 1.36, z: 2.61, front: 13.36, back: 14.51, thickness: 0.06 },
  { y: 1.3, z: 2.905, front: 13.62, back: 14.28, thickness: 0.04 },
]
const fin: Station[] = [
  { y: 2.3, z: 0, front: 8.6, back: 13.91, thickness: 0.3 },
  { y: 2.42, z: 0, front: 9.2, back: 13.91, thickness: 0.28 },
  { y: 2.886, z: 0, front: 11.26, back: 13.91, thickness: 0.2 },
  { y: 4.9, z: 0, front: 13.53, back: 14.92, thickness: 0.09 },
  { y: 4.91, z: 0, front: 13.54, back: 15.02, thickness: 0.09 },
  { y: 5.09, z: 0, front: 13.74, back: 15.02, thickness: 0.07 },
]
const ventral: Station[] = [
  { y: 1, z: 0.45, front: 10.2, back: 11.74, thickness: 0.06 },
  { y: 0.505, z: 0.6, front: 10.54, back: 11.74, thickness: 0.05 },
  { y: 0.278, z: 0.68, front: 10.67, back: 10.95, thickness: 0.03 },
]

const paint = (color: string, roughness = 0.55, metalness = 0.15) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness })

export function f16Model(): THREE.Group {
  const skin = paint('#8e95a0')
  const dark = paint('#3d4148', 0.45, 0.5)
  const black = paint('#0b0c0e', 1, 0)
  const tyre = paint('#17191c', 0.9, 0)
  const strut = paint('#c3c7cd', 0.4, 0.4)
  const glass = new THREE.MeshPhysicalMaterial({
    color: '#c79a45',
    roughness: 0.12,
    metalness: 0.25,
    clearcoat: 1,
  })

  const group = new THREE.Group()
  const add = (material: THREE.Material, ...parts: THREE.BufferGeometry[]) =>
    parts.forEach((part) => group.add(new THREE.Mesh(part, material)))

  add(skin, bodyGeometry({ sections: fuselage }), bodyGeometry({ sections: intake, shape: 2.5, rake: 0.29 }))
  add(glass, bodyGeometry({ sections: canopy }))
  add(dark, bodyGeometry({ sections: nozzle }))
  // Темні вставки замість порожнин: внутрішню будову не показуємо.
  add(
    black,
    bodyGeometry({ sections: [[3.93, 0.57, 1.19, 0.85], [4.3, 0.57, 1.19, 0.85]], shape: 2.5, rake: 0.26 }),
    bodyGeometry({ sections: [[14.3, 0.38, 2.05, 1.28], [14.53, 0.38, 2.05, 1.28]] }),
  )
  add(skin, wingGeometry(fin))

  const seam = new THREE.LineBasicMaterial({ color: '#5a606a' })
  const draw = (...lines: THREE.BufferGeometry[]) => lines.forEach((part) => group.add(new THREE.Line(part, seam)))
  draw(...[1.68, 7.2, 11.74].map((x) => bodySeam({ sections: fuselage }, x)))
  draw(bodySeam({ sections: canopy }, 4.6))
  // Кермо напряму, далі закрилок і носок крила.
  draw(...wingSeams(fin, [[2, 1], [2, 0.65], [3, 0.64], [3, 1]]))
  for (const side of [1, -1] as const) {
    add(skin, ...[wing, shelf, tailplane, ventral].map((stations) => wingGeometry(stations, side)))
    draw(...wingSeams(wing, [[4, 0.76], [4.69, 0.77], [4.69, 1]], side))
    draw(...wingSeams(wing, [[4, 0.16], [5, 0.24]], side))
    add(skin, bodyGeometry({ sections: rail, z: side * 4.851 }))
    add(tyre, wheel([8.99, 0.361, side * 1.205], 0.361, 0.2))
    add(strut, wheel([8.99, 0.361, side * 1.205], 0.17, 0.22), rod([8.5, 1, side * 0.55], [8.99, 0.361, side * 1.12], 0.055))
  }
  add(tyre, wheel([4.86, 0.262, 0], 0.262, 0.15))
  add(strut, wheel([4.86, 0.262, 0], 0.12, 0.17), rod([4.9, 0.9, 0.11], [4.86, 0.262, 0.11], 0.04))
  add(strut, rod([-0.49, 1.375, 0], [0.05, 1.395, 0], 0.018))
  return group
}

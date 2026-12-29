import { assemble, both, gear, propeller, tailWheel } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/p-51d.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 2.4, 2.36],
  [0.2, 0.22, 2.62, 2.13],
  [0.6, 0.34, 2.78, 1.95],
  [1.3, 0.38, 2.85, 1.86],
  [2.6, 0.44, 2.94, 1.78],
  [4.4, 0.44, 2.98, 1.69],
  [5.4, 0.43, 2.97, 1.7],
  [6.9, 0.31, 2.86, 1.8],
  [8.3, 0.16, 2.66, 2],
  [9.5, 0.04, 2.4, 2.19],
]
const canopy: Section[] = [
  [3.7, 0.05, 2.98, 2.88],
  [4, 0.27, 3.27, 2.75],
  [4.45, 0.35, 3.42, 2.75],
  [5.1, 0.29, 3.33, 2.75],
  [6, 0.03, 2.94, 2.86],
]
const scoop: Section[] = [
  [4.82, 0.23, 1.76, 1.5],
  [5.5, 0.3, 1.85, 1.42],
  [6.3, 0.28, 1.9, 1.48],
  [6.8, 0.2, 1.95, 1.72],
  [7.1, 0.08, 1.95, 1.84],
]
const wing: Station[] = [
  { y: 1.89, z: 0.3, front: 2.24, back: 5.31, thickness: 0.34 },
  { y: 1.96, z: 1.1, front: 2.9, back: 5.21, thickness: 0.28 },
  { y: 2.44, z: 5.2, front: 3.42, back: 4.72, thickness: 0.12 },
  { y: 2.46, z: 5.45, front: 3.48, back: 4.66, thickness: 0.08 },
  { y: 2.47, z: 5.64, front: 3.72, back: 4.48, thickness: 0.03 },
]
const tailplane: Station[] = [
  { y: 2.61, z: 0, front: 7.98, back: 9.36, thickness: 0.13 },
  { y: 2.62, z: 1.7, front: 8.38, back: 9.3, thickness: 0.06 },
  { y: 2.62, z: 1.88, front: 8.46, back: 9.24, thickness: 0.04 },
  { y: 2.62, z: 2, front: 8.65, back: 9.1, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.15, z: 0, front: 8.4, back: 9.55, thickness: 0.06 },
  { y: 2.3, z: 0, front: 7.8, back: 9.83, thickness: 0.12 },
  { y: 2.62, z: 0, front: 7.4, back: 9.81, thickness: 0.13 },
  { y: 2.95, z: 0, front: 8.3, back: 9.78, thickness: 0.11 },
  { y: 3.55, z: 0, front: 8.61, back: 9.62, thickness: 0.06 },
  { y: 3.72, z: 0, front: 8.7, back: 9.48, thickness: 0.04 },
  { y: 3.8, z: 0, front: 8.9, back: 9.3, thickness: 0.02 },
]

export const p51D = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin), bodyGeometry({ sections: scoop, shape: 3 })],
      glass: [bodyGeometry({ sections: canopy })],
      black: [bodyGeometry({ sections: [[4.81, 0.19, 1.73, 1.53], [5.2, 0.19, 1.73, 1.53]], shape: 3 })],
      seams: [
        ...[0.6, 2.7, 6.9].map((x) => bodySeam({ sections: fuselage }, x)),
        ...[4.2].map((x) => bodySeam({ sections: canopy }, x)),
        ...wingSeams(fin, [[1.5, 0.68], [5, 0.5]]),
      ],
    },
    propeller(0.46, 2.38, 1.7, 4, 'up'),
    tailWheel(8.38, 1.5, [8.2, 2.1, 0]),
    ...both((side) => ({
      skin: [
        ...[wing, tailplane].map((stations) => wingGeometry(stations, side)),
      ],
      // Вихлопні патрубки.
      dark: [rod([1, 2.6, side * 0.32], [2.4, 2.6, side * 0.385], 0.04)],
      seams: [
        ...wingSeams(wing, [[1, 0.71], [3, 0.79]], side),
        ...wingSeams(wing, [[1.5, 0.75], [1.5, 1]], side),
        ...wingSeams(tailplane, [[0.1, 0.68], [2, 0.6]], side),
      ],
    })),
    ...both((side) => gear(3, 0.35, side * 1.83, 0.22, [3, 1.95, side * 1.6])),
  )

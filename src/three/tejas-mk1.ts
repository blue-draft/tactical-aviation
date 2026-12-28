import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/tejas-mk1.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 1.82, 1.78],
  [1.4, 0.34, 2.16, 1.56],
  [3, 0.58, 2.44, 1.36],
  [5, 0.68, 2.83, 1.2],
  [6, 0.72, 2.96, 1.21],
  [8.6, 0.78, 2.92, 1.24],
  [10, 0.72, 2.75, 1.28],
  [12, 0.54, 2.46, 1.48],
]
const intake: Section[] = [
  [4.7, 0.32, 2.3, 1.34, 3.5],
  [6, 0.38, 2.3, 1.22, 3.5],
  [7.6, 0.32, 2.26, 1.32, 3],
  [9.2, 0.1, 2.1, 1.65, 2],
]
const canopy: Section[] = [
  [2.8, 0.03, 2.42, 2.34],
  [3.3, 0.3, 2.83, 2.33],
  [4, 0.43, 3.13, 2.4],
  [4.6, 0.41, 3.19, 2.55],
  [5.3, 0.25, 3.12, 2.75],
  [6, 0.03, 2.97, 2.89],
]
const wing: Station[] = [
  { y: 2.34, z: 0.4, front: 4, back: 12.12, thickness: 0.26 },
  { y: 2.33, z: 0.7, front: 4.7, back: 12.08, thickness: 0.26 },
  { y: 2.31, z: 1.6, front: 6.8, back: 11.98, thickness: 0.24 },
  { y: 2.24, z: 3.9, front: 10.34, back: 11.73, thickness: 0.06 },
  { y: 2.23, z: 4.1, front: 10.9, back: 11.7, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.6, z: 0, front: 7.2, back: 12.32, thickness: 0.2 },
  { y: 2.88, z: 0, front: 8.1, back: 12.35, thickness: 0.19 },
  { y: 3.02, z: 0, front: 9, back: 12.36, thickness: 0.18 },
  { y: 4.2, z: 0, front: 10.62, back: 12.5, thickness: 0.07 },
  { y: 4.4, z: 0, front: 10.9, back: 12.2, thickness: 0.04 },
]

export const tejasMk1 = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[2.1, 7.2, 9.4].map((x) => bodySeam({ sections: fuselage }, x)),
        ...wingSeams(fin, [[1.1, 0.83], [2.95, 0.7]]),
      ],
    },
    nozzle([[11.9, 0.47, 2.39, 1.55], [12.6, 0.45, 2.34, 1.56], [13.2, 0.37, 2.24, 1.63]]),
    ...both((side) => ({
      skin: [bodyGeometry({ sections: intake, rake: 0.2, z: side * 0.7 }), wingGeometry(wing, side)],
      black: [bodyGeometry({ sections: [[4.7, 0.24, 2.21, 1.43], [5.3, 0.24, 2.21, 1.43]], shape: 3.5, rake: 0.18, z: side * 0.71 })],
      seams: [
        ...wingSeams(wing, [[2, 0.08], [3, 0.2]], side),
        ...wingSeams(wing, [[1.05, 0.88], [3, 0.42]], side),
        ...wingSeams(wing, [[2.3, 0.76], [2.3, 1]], side),
      ],
    })),
    ...both((side) => gear(4.2, 0.24, side * 0.09, 0.13, [4.3, 1.3, 0])),
    ...both((side) => gear(8.3, 0.36, side * 1.1, 0.22, [8, 1.35, side * 0.65])),
  )

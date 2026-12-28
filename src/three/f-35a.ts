import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/f-35a.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.01, 1.93, 1.91, 1.5],
  [0.8, 0.25, 2.2, 1.6, 1.5],
  [1.8, 0.54, 2.42, 1.38, 1.5],
  [2.9, 0.73, 2.62, 1.24, 1.5],
  [4, 0.88, 2.81, 1.12, 1.55],
  [5.6, 0.92, 2.99, 1.02, 1.7],
  [7.5, 0.98, 3.02, 1.01, 2],
  [10, 1, 2.86, 1.04, 2.3],
  [12, 0.9, 2.68, 1.17, 2.3],
  [13.7, 0.68, 2.52, 1.36, 2],
]
const intake: Section[] = [
  [4.3, 0.38, 2.33, 1.15, 3.2],
  [5.6, 0.55, 2.36, 1.08, 3],
  [6.9, 0.68, 2.34, 1.05, 3],
  [10, 0.7, 2.28, 1.08, 3],
  [12, 0.52, 2.2, 1.28, 2.8],
  [13.5, 0.15, 2.05, 1.75, 2],
]
const canopy: Section[] = [
  [2.4, 0.03, 2.56, 2.46],
  [3, 0.35, 2.96, 2.42],
  [3.8, 0.5, 3.18, 2.45],
  [4.5, 0.47, 3.2, 2.55],
  [5.2, 0.29, 3.11, 2.75],
  [5.9, 0.03, 3, 2.92],
]
const wing: Station[] = [
  { y: 2.14, z: 0.8, front: 6.15, back: 12, thickness: 0.32 },
  { y: 2.13, z: 1.8, front: 6.9, back: 11.97, thickness: 0.3 },
  { y: 2.07, z: 5, front: 9.3, back: 10.95, thickness: 0.08 },
  { y: 2.07, z: 5.335, front: 9.6, back: 10.6, thickness: 0.04 },
]
const tailplane: Station[] = [
  { y: 2.05, z: 1, front: 11.26, back: 14.6, thickness: 0.16 },
  { y: 2.01, z: 2.6, front: 12.99, back: 15.67, thickness: 0.08 },
  { y: 1.99, z: 3.35, front: 13.8, back: 14.9, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.2, z: 1.25, front: 9.4, back: 13.78, thickness: 0.2 },
  { y: 2.6, z: 1.44, front: 9.9, back: 14.02, thickness: 0.18 },
  { y: 2.84, z: 1.55, front: 10.6, back: 14.16, thickness: 0.17 },
  { y: 3.4, z: 1.82, front: 11.36, back: 14.5, thickness: 0.12 },
  { y: 4.39, z: 2.29, front: 12.7, back: 13.7, thickness: 0.04 },
]

export const f35A = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage })],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [...[1.7, 6.8, 10.6].map((x) => bodySeam({ sections: fuselage }, x))],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.6, z: side * 1.12 }),
        ...[wing, tailplane, fin].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[4.31, 0.3, 2.25, 1.24], [5.3, 0.3, 2.25, 1.24]], shape: 3.2, rake: 0.54, z: side * 1.12 })],
      seams: [
        ...wingSeams(wing, [[1, 0.1], [2, 0.16]], side),
        ...wingSeams(wing, [[1, 0.76], [2, 0.68]], side),
        ...wingSeams(wing, [[1.5, 0.73], [1.5, 1]], side),
        ...wingSeams(fin, [[2.1, 0.76], [3, 0.63], [3, 1]], side),
      ],
    })),
    nozzle([[13.6, 0.64, 2.5, 1.36], [14.3, 0.58, 2.42, 1.48], [15, 0.48, 2.3, 1.62]]),
    gear(4, 0.28, 0, 0.2, [4.1, 1.4, 0.14]),
    ...both((side) => gear(8.7, 0.42, side * 1.8, 0.26, [8.5, 1.3, side * 1.3])),
  )

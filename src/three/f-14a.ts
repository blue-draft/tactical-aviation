import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/f-14a.tsx`. Перерізи між видами приблизні. Крило розкладене. */
const fuselage: Section[] = [
  [0, 0.01, 1.96, 1.94],
  [0.5, 0.2, 2.12, 1.77],
  [1.1, 0.37, 2.28, 1.6],
  [2.4, 0.58, 2.48, 1.4],
  [4, 0.68, 2.64, 1.3],
  [6, 0.68, 2.87, 1.31],
  [7.8, 0.68, 3.01, 1.4],
  [9.3, 0.72, 3, 1.75],
  [11, 0.8, 2.93, 2.05],
  [13, 0.8, 2.8, 2.1],
  [17, 0.76, 2.48, 2.02],
  [18.2, 0.5, 2.24, 2.1],
]
const intake: Section[] = [
  [6.6, 0.54, 2.6, 1.2, 7],
  [9, 0.56, 2.62, 1.11, 6],
  [11, 0.57, 2.6, 1.1, 4.5],
  [14, 0.58, 2.55, 1.2, 3],
  [17, 0.59, 2.43, 1.37, 2.1],
]
const canopy: Section[] = [
  [3.7, 0.03, 2.64, 2.54],
  [4.4, 0.38, 3.04, 2.5],
  [5.3, 0.5, 3.31, 2.55],
  [6.2, 0.49, 3.32, 2.65],
  [7.2, 0.3, 3.17, 2.8],
  [8, 0.03, 3.02, 2.94],
]
const glove: Station[] = [
  { y: 2.6, z: 0.4, front: 5.55, back: 17, thickness: 0.3 },
  { y: 2.6, z: 1, front: 6.43, back: 17, thickness: 0.32 },
  { y: 2.6, z: 2, front: 7.9, back: 16.9, thickness: 0.34 },
  { y: 2.59, z: 2.2, front: 8.2, back: 15.2, thickness: 0.34 },
  { y: 2.57, z: 2.95, front: 9.3, back: 13, thickness: 0.3 },
  { y: 2.57, z: 3.05, front: 9.6, back: 10.4, thickness: 0.06 },
]
const wing: Station[] = [
  { y: 2.57, z: 2, front: 8.98, back: 12.88, thickness: 0.34 },
  { y: 2.56, z: 2.9, front: 9.3, back: 12.91, thickness: 0.32 },
  { y: 2.475, z: 9.55, front: 11.68, back: 13.1, thickness: 0.09 },
  { y: 2.47, z: 9.7, front: 11.84, back: 13.05, thickness: 0.07 },
  { y: 2.47, z: 9.77, front: 12, back: 13, thickness: 0.05 },
]
const tailplane: Station[] = [
  { y: 2.02, z: 1.8, front: 14.7, back: 18.17, thickness: 0.16 },
  { y: 1.9, z: 4.8, front: 17.86, back: 19.1, thickness: 0.05 },
  { y: 1.895, z: 4.98, front: 18.05, back: 18.95, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.4, z: 1.59, front: 13.2, back: 17.6, thickness: 0.2 },
  { y: 2.7, z: 1.61, front: 13.9, back: 17.7, thickness: 0.18 },
  { y: 2.86, z: 1.63, front: 14.8, back: 17.75, thickness: 0.17 },
  { y: 4.7, z: 1.79, front: 17, back: 18.35, thickness: 0.07 },
  { y: 4.82, z: 1.805, front: 17.2, back: 18.32, thickness: 0.06 },
  { y: 4.88, z: 1.81, front: 17.5, back: 18.3, thickness: 0.04 },
]
const ventral: Station[] = [
  { y: 1.5, z: 1.68, front: 14.5, back: 17.1, thickness: 0.06 },
  { y: 1.3, z: 1.71, front: 14.8, back: 17.07, thickness: 0.06 },
  { y: 0.84, z: 1.82, front: 15.7, back: 16.9, thickness: 0.03 },
]

export const f14A = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage })],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[2, 3.4, 9].map((x) => bodySeam({ sections: fuselage }, x)),
        ...[4.7, 6.3].map((x) => bodySeam({ sections: canopy }, x)),
      ],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.7, z: side * 1.42 }),
        ...[glove, wing, tailplane, fin, ventral].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[6.62, 0.46, 2.51, 1.3], [8, 0.46, 2.51, 1.3]], shape: 7, rake: 0.65, z: side * 1.42 })],
      seams: [
        ...wingSeams(wing, [[1.1, 0.14], [2, 0.24]], side),
        ...wingSeams(wing, [[1.1, 0.8], [2, 0.74]], side),
        ...wingSeams(fin, [[2, 1], [2, 0.75], [2.75, 0.62], [2.75, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[16.9, 0.57, 2.42, 1.38], [17.7, 0.53, 2.32, 1.48], [18.5, 0.45, 2.24, 1.56]], side * 1.42)),
    ...both((side) => gear(5.8, 0.3, side * 0.17, 0.18, [5.9, 1.5, 0])),
    ...both((side) => gear(12.6, 0.46, side * 2.5, 0.28, [12.3, 1.8, side * 1.85])),
  )

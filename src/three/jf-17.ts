import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/jf-17.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 1.82, 1.78],
  [1.4, 0.34, 2.13, 1.57],
  [3, 0.58, 2.4, 1.37],
  [5, 0.69, 2.71, 1.2],
  [5.9, 0.7, 2.8, 1.21],
  [9, 0.74, 2.76, 1.23],
  [11, 0.68, 2.6, 1.28],
  [12.9, 0.58, 2.42, 1.44],
]
const intake: Section[] = [
  [4.5, 0.32, 2.3, 1.33, 3.5],
  [6, 0.38, 2.34, 1.26, 3.5],
  [7.6, 0.36, 2.32, 1.28, 3],
  [10.6, 0.12, 2.1, 1.55, 2],
]
const canopy: Section[] = [
  [2.9, 0.03, 2.39, 2.31],
  [3.4, 0.3, 2.74, 2.3],
  [4.1, 0.42, 2.96, 2.35],
  [4.7, 0.4, 3, 2.45],
  [5.4, 0.24, 2.93, 2.6],
  [6, 0.03, 2.81, 2.73],
]
const wing: Station[] = [
  { y: 2.23, z: 0.5, front: 4.05, back: 10.84, thickness: 0.2 },
  { y: 2.23, z: 0.8, front: 4.6, back: 10.8, thickness: 0.2 },
  { y: 2.22, z: 1.3, front: 6.6, back: 10.74, thickness: 0.22 },
  { y: 2.18, z: 4.4, front: 8.93, back: 10.4, thickness: 0.07 },
  { y: 2.18, z: 4.72, front: 9.05, back: 10.38, thickness: 0.04 },
]
const tailplane: Station[] = [
  { y: 1.96, z: 0.4, front: 11, back: 13.67, thickness: 0.13 },
  { y: 1.95, z: 2.1, front: 12.7, back: 14.33, thickness: 0.06 },
  { y: 1.95, z: 2.4, front: 13, back: 13.9, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.5, z: 0, front: 8.8, back: 13.4, thickness: 0.2 },
  { y: 2.68, z: 0, front: 9.5, back: 13.47, thickness: 0.19 },
  { y: 2.9, z: 0, front: 10.8, back: 13.55, thickness: 0.17 },
  { y: 4.3, z: 0, front: 12.22, back: 14.1, thickness: 0.07 },
  { y: 4.57, z: 0, front: 12.5, back: 13.9, thickness: 0.04 },
]
const ventral: Station[] = [
  { y: 1.5, z: 0.5, front: 10.85, back: 13.05, thickness: 0.06 },
  { y: 1.36, z: 0.6, front: 11.06, back: 12.95, thickness: 0.06 },
  { y: 0.86, z: 0.9, front: 11.8, back: 12.7, thickness: 0.03 },
]

export const jf17 = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[2, 7, 11.6].map((x) => bodySeam({ sections: fuselage }, x)),
        ...wingSeams(fin, [[1.2, 0.83], [2.8, 0.7], [2.8, 1]]),
      ],
    },
    nozzle([[12.8, 0.5, 2.35, 1.51], [13.5, 0.47, 2.32, 1.54], [14.1, 0.39, 2.25, 1.61]]),
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.3, z: side * 0.74 }),
        ...[wing, tailplane, ventral].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[4.5, 0.24, 2.21, 1.42], [5.1, 0.24, 2.21, 1.42]], shape: 3.5, rake: 0.27, z: side * 0.75 })],
      seams: [
        ...wingSeams(wing, [[2.1, 0.08], [3, 0.14]], side),
        ...wingSeams(wing, [[2.1, 0.8], [3, 0.5]], side),
        ...wingSeams(wing, [[2.45, 0.7], [2.45, 1]], side),
      ],
    })),
    ...both((side) => gear(4, 0.27, side * 0.09, 0.13, [4.1, 1.3, 0])),
    ...both((side) => gear(8.7, 0.38, side * 1.22, 0.23, [8.4, 1.35, side * 0.7])),
  )

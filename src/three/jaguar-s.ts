import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/jaguar-s.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [1, 0.02, 1.94, 1.9],
  [1.7, 0.23, 2.11, 1.66],
  [2.6, 0.4, 2.27, 1.53],
  [3.8, 0.54, 2.5, 1.43],
  [5.9, 0.6, 2.93, 1.31],
  [8, 0.58, 3.02, 1.22],
  [10, 0.52, 3, 1.17],
  [12, 0.4, 2.92, 1.4],
  [13.4, 0.31, 2.86, 2.02],
  [15.5, 0.16, 2.76, 2.38],
  [15.9, 0.04, 2.6, 2.52],
]
const engines: Section[] = [
  [8.6, 0.45, 2.2, 1.25, 3],
  [10.6, 0.74, 2.3, 1.17, 3.2],
  [12.7, 0.73, 2.04, 1.21, 3],
]
const intake: Section[] = [
  [6.4, 0.3, 2.64, 1.42, 6],
  [8, 0.36, 2.71, 1.25, 5],
  [10.6, 0.34, 2.5, 1.24, 4],
  [12.4, 0.1, 2, 1.4, 3],
]
const canopy: Section[] = [
  [3.7, 0.03, 2.5, 2.42],
  [4.2, 0.31, 2.86, 2.4],
  [4.8, 0.43, 3.08, 2.45],
  [5.3, 0.4, 3.12, 2.55],
  [5.8, 0.23, 3.05, 2.75],
  [6.2, 0.03, 2.97, 2.89],
]
const wing: Station[] = [
  { y: 2.81, z: 0.3, front: 6.98, back: 11.65, thickness: 0.3 },
  { y: 2.8, z: 0.7, front: 7.4, back: 11.72, thickness: 0.29 },
  { y: 2.7, z: 4.1, front: 10.95, back: 12.35, thickness: 0.09 },
  { y: 2.69, z: 4.345, front: 11.3, back: 12.3, thickness: 0.05 },
]
const tailplane: Station[] = [
  { y: 2.48, z: 0.15, front: 13.29, back: 15.7, thickness: 0.14 },
  { y: 2.2, z: 2.1, front: 15.51, back: 16.83, thickness: 0.06 },
  { y: 2.17, z: 2.27, front: 15.7, back: 16.6, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.75, z: 0, front: 10.7, back: 15.51, thickness: 0.2 },
  { y: 2.92, z: 0, front: 11.27, back: 15.55, thickness: 0.19 },
  { y: 3.12, z: 0, front: 12, back: 15.59, thickness: 0.18 },
  { y: 4.74, z: 0, front: 14.1, back: 15.92, thickness: 0.07 },
  { y: 4.89, z: 0, front: 14.6, back: 15.95, thickness: 0.04 },
]
const ventral: Station[] = [
  { y: 1.75, z: 0.46, front: 11.2, back: 13.78, thickness: 0.06 },
  { y: 1.6, z: 0.5, front: 11.4, back: 13.7, thickness: 0.06 },
  { y: 1.12, z: 0.62, front: 12, back: 13.4, thickness: 0.03 },
]

export const jaguarS = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), bodyGeometry({ sections: engines }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      strut: [rod([0, 1.92, 0], [1.1, 1.92, 0], 0.02)],
      seams: [
        ...[2.4, 3.5, 14.2].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 4.45),
        ...wingSeams(fin, [[1.1, 0.83], [2.6, 0.55], [2.6, 1]]),
      ],
    },
    gear(4.5, 0.3, 0, 0.22, [4.6, 1.5, 0.15]),
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.2, z: side * 0.7 }),
        ...[wing, tailplane, ventral].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[6.41, 0.22, 2.56, 1.5], [7.1, 0.22, 2.56, 1.5]], shape: 6, rake: 0.19, z: side * 0.71 })],
      seams: [
        ...wingSeams(wing, [[1.05, 0.11], [2, 0.16]], side),
        ...wingSeams(wing, [[1.05, 0.83], [2, 0.6]], side),
        ...wingSeams(wing, [[1.7, 0], [1.7, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[12.6, 0.31, 1.97, 1.27], [13.2, 0.29, 1.96, 1.31], [13.7, 0.25, 1.92, 1.38]], side * 0.38)),
    ...[1.01, 1.31].flatMap((z) => both((side) => gear(9.8, 0.38, side * z, 0.18, [9.6, 1.4, side * 0.75]))),
  )

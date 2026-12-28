import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/mirage-f1c.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 1.88, 1.84],
  [1.2, 0.22, 2.07, 1.62],
  [2.6, 0.42, 2.32, 1.38],
  [4.8, 0.62, 2.67, 1.11],
  [7, 0.76, 2.87, 1.04],
  [9, 0.78, 2.87, 1.04],
  [11, 0.78, 2.78, 1.07],
  [14.1, 0.62, 2.54, 1.28],
]
const intake: Section[] = [
  [5.6, 0.45, 2.37, 1.4],
  [7, 0.5, 2.5, 1.32],
  [9.6, 0.38, 2.3, 1.35],
  [11, 0.2, 2.1, 1.5],
]
const cone: Section[] = [
  [5.1, 0.01, 1.9, 1.88],
  [5.7, 0.18, 2.13, 1.65],
]
const canopy: Section[] = [
  [3.4, 0.03, 2.45, 2.37],
  [3.9, 0.29, 2.79, 2.35],
  [4.7, 0.43, 3.07, 2.4],
  [5.3, 0.42, 3.1, 2.5],
  [5.9, 0.25, 3, 2.65],
  [6.5, 0.03, 2.88, 2.8],
]
const rail: Section[] = [
  [8.9, 0.02, 2.46, 2.42],
  [9.1, 0.058, 2.51, 2.38],
  [11.4, 0.058, 2.51, 2.38],
]
const wing: Station[] = [
  { y: 2.68, z: 0.5, front: 6.32, back: 11.33, thickness: 0.32 },
  { y: 2.67, z: 0.75, front: 6.55, back: 11.29, thickness: 0.3 },
  { y: 2.52, z: 2.9, front: 8.5, back: 10.91, thickness: 0.15 },
  { y: 2.52, z: 2.94, front: 8.31, back: 10.9, thickness: 0.15 },
  { y: 2.44, z: 4.1, front: 9.52, back: 10.7, thickness: 0.06 },
]
const tailplane: Station[] = [
  { y: 1.85, z: 0.4, front: 11.68, back: 14.45, thickness: 0.14 },
  { y: 1.83, z: 2, front: 13.6, back: 15.3, thickness: 0.06 },
  { y: 1.83, z: 2.25, front: 13.9, back: 14.9, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.6, z: 0, front: 9.3, back: 13.92, thickness: 0.2 },
  { y: 2.78, z: 0, front: 9.85, back: 13.98, thickness: 0.19 },
  { y: 3, z: 0, front: 11, back: 14.05, thickness: 0.18 },
  { y: 4.2, z: 0, front: 12.52, back: 14.4, thickness: 0.08 },
  { y: 4.5, z: 0, front: 12.9, back: 14.3, thickness: 0.05 },
]
const ventral: Station[] = [
  { y: 1.35, z: 0.38, front: 11.55, back: 13.9, thickness: 0.06 },
  { y: 1.2, z: 0.47, front: 11.72, back: 13.8, thickness: 0.06 },
  { y: 0.68, z: 0.79, front: 12.4, back: 13.5, thickness: 0.03 },
]

export const mirageF1C = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[2.4, 7.6, 10.4, 12.6].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 4.25),
        ...wingSeams(fin, [[1.2, 0.83], [2.9, 0.72]]),
      ],
    },
    nozzle([[13.9, 0.55, 2.46, 1.36], [14.4, 0.52, 2.42, 1.42], [14.9, 0.45, 2.36, 1.5]]),
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, z: side * 0.6 }),
        bodyGeometry({ sections: rail, z: side * 4.142 }),
        ...[wing, tailplane, ventral].map((stations) => wingGeometry(stations, side)),
      ],
      dark: [bodyGeometry({ sections: cone, z: side * 0.78 })],
      black: [bodyGeometry({ sections: [[5.59, 0.37, 2.29, 1.48], [6.2, 0.37, 2.29, 1.48]], z: side * 0.61 })],
      seams: [
        ...wingSeams(wing, [[1.05, 0.1], [2, 0.16]], side),
        ...wingSeams(wing, [[1.05, 0.84], [4, 0.6]], side),
        ...wingSeams(wing, [[2, 0.8], [2, 1]], side),
      ],
    })),
    ...both((side) => gear(4.7, 0.25, side * 0.11, 0.14, [4.8, 1.2, 0])),
    ...[1.12, 1.38].flatMap((z) => both((side) => gear(9.3, 0.37, side * z, 0.18, [9.1, 1.4, side * 0.85]))),
  )

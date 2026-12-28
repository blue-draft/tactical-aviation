import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/f-18c.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.01, 1.96, 1.94, 2],
  [0.5, 0.19, 2.11, 1.77, 2],
  [1.1, 0.36, 2.23, 1.6, 2],
  [2.3, 0.56, 2.42, 1.33, 2],
  [4, 0.67, 2.61, 1.11, 2],
  [6, 0.66, 2.85, 1.04, 2],
  [7.8, 0.68, 2.81, 1.02, 2],
  [10.4, 0.78, 2.62, 1.09, 2.1],
  [13, 0.92, 2.51, 1.2, 2.5],
  [15.2, 0.96, 2.4, 1.36, 3],
]
const intake: Section[] = [
  [7.7, 0.33, 2.06, 1.06, 3],
  [9, 0.36, 2.18, 1.05, 3],
  [12, 0.36, 2.2, 1.15, 3],
  [14, 0.26, 2.15, 1.35, 2.6],
  [15.1, 0.12, 2.05, 1.65, 2],
]
const canopy: Section[] = [
  [2.95, 0.03, 2.5, 2.42],
  [3.5, 0.35, 2.9, 2.4],
  [4.3, 0.46, 3.18, 2.45],
  [4.9, 0.44, 3.19, 2.55],
  [5.6, 0.27, 3.03, 2.65],
  [6.25, 0.03, 2.87, 2.78],
]
const rail: Section[] = [
  [9.9, 0.02, 2.23, 2.19],
  [10.15, 0.075, 2.29, 2.13],
  [12.45, 0.075, 2.29, 2.13],
]
const lex: Station[] = [
  { y: 2.3, z: 0.3, front: 4.3, back: 12.6, thickness: 0.2 },
  { y: 2.3, z: 0.5, front: 4.6, back: 12.6, thickness: 0.2 },
  { y: 2.29, z: 0.77, front: 5.8, back: 12.6, thickness: 0.2 },
  { y: 2.28, z: 1.05, front: 6.6, back: 12.5, thickness: 0.2 },
  { y: 2.27, z: 1.36, front: 7.6, back: 12.3, thickness: 0.18 },
  { y: 2.26, z: 1.6, front: 8.6, back: 10, thickness: 0.06 },
]
const wing: Station[] = [
  { y: 2.27, z: 0.9, front: 8.27, back: 12.79, thickness: 0.26 },
  { y: 2.26, z: 1.35, front: 8.5, back: 12.75, thickness: 0.25 },
  { y: 2.21, z: 5.6, front: 10.67, back: 12.35, thickness: 0.08 },
]
const tailplane: Station[] = [
  { y: 1.98, z: 0.85, front: 13.6, back: 16.05, thickness: 0.14 },
  { y: 1.88, z: 3, front: 15.79, back: 16.95, thickness: 0.06 },
  { y: 1.87, z: 3.3, front: 16.1, back: 17.07, thickness: 0.04 },
]
const fin: Station[] = [
  { y: 2.1, z: 0.82, front: 10.6, back: 14.43, thickness: 0.2 },
  { y: 2.5, z: 0.95, front: 11.1, back: 14.52, thickness: 0.18 },
  { y: 4.5, z: 1.61, front: 13.6, back: 14.85, thickness: 0.07 },
  { y: 4.66, z: 1.66, front: 13.85, back: 14.85, thickness: 0.05 },
]

export const f18C = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage })],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[1.5, 2.9, 12.4].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 3.85),
      ],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.32, z: side * 1.01 }),
        bodyGeometry({ sections: rail, z: side * 5.64 }),
        ...[lex, wing, tailplane, fin].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[7.7, 0.25, 1.98, 1.14], [8.4, 0.25, 1.98, 1.14]], shape: 3, rake: 0.29, z: side * 1.02 })],
      seams: [
        ...wingSeams(wing, [[1, 0.12], [2, 0.18]], side),
        ...wingSeams(wing, [[1, 0.82], [2, 0.7]], side),
        ...wingSeams(wing, [[1.6, 0.05], [1.6, 1]], side),
        ...wingSeams(fin, [[1.1, 1], [1.1, 0.8], [1.6, 0.74], [1.6, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[15, 0.43, 2.36, 1.36], [15.8, 0.39, 2.28, 1.43], [16.55, 0.33, 2.2, 1.52]], side * 0.5)),
    ...both((side) => gear(4.5, 0.28, side * 0.13, 0.14, [4.6, 1.3, 0])),
    ...both((side) => gear(9.9, 0.38, side * 1.55, 0.24, [9.3, 1.3, side * 1])),
  )

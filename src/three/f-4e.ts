import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/f-4e.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 1.8, 1.76],
  [0.5, 0.26, 2.02, 1.47],
  [1.2, 0.45, 2.2, 1.28],
  [2.2, 0.6, 2.36, 1.2],
  [4, 0.74, 2.64, 1.13],
  [6, 0.76, 2.89, 1.08],
  [7.8, 0.72, 3.06, 1.07],
  [10.4, 0.62, 3.11, 1.07],
  [12.4, 0.48, 3.02, 1.25],
  [14, 0.35, 2.98, 2],
  [15.8, 0.27, 2.97, 2.25],
  [18.5, 0.16, 2.95, 2.6],
  [18.9, 0.05, 2.83, 2.77],
]
const intake: Section[] = [
  [5.5, 0.38, 2.8, 1.24, 4],
  [7.4, 0.5, 2.84, 1.15, 3.5],
  [10, 0.52, 2.7, 1.09, 3],
  [12.4, 0.46, 2.38, 1.12, 2.5],
  [14, 0.42, 2.18, 1.17, 2.1],
]
const canopy: Section[] = [
  [3.4, 0.03, 2.56, 2.48],
  [4, 0.33, 2.92, 2.45],
  [4.9, 0.46, 3.16, 2.5],
  [6, 0.46, 3.24, 2.65],
  [7, 0.28, 3.2, 2.8],
  [7.9, 0.03, 3.07, 2.99],
]
const wing: Station[] = [
  { y: 1.45, z: 0.5, front: 5.87, back: 12.63, thickness: 0.36 },
  { y: 1.45, z: 1.2, front: 6.8, back: 12.77, thickness: 0.34 },
  { y: 1.49, z: 4, front: 10.5, back: 13.34, thickness: 0.15 },
  { y: 1.49, z: 4.04, front: 10.25, back: 13.35, thickness: 0.15 },
  { y: 1.93, z: 5.75, front: 12.43, back: 13.7, thickness: 0.06 },
  { y: 1.955, z: 5.885, front: 12.75, back: 13.55, thickness: 0.03 },
]
const tailplane: Station[] = [
  { y: 2.29, z: 0.15, front: 15.43, back: 18.2, thickness: 0.14 },
  { y: 1.38, z: 2.55, front: 18.16, back: 19.2, thickness: 0.05 },
  { y: 1.31, z: 2.72, front: 18.35, back: 19.15, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.75, z: 0, front: 12, back: 18.5, thickness: 0.22 },
  { y: 2.95, z: 0, front: 12.77, back: 18.51, thickness: 0.21 },
  { y: 3.24, z: 0, front: 14.4, back: 18.54, thickness: 0.18 },
  { y: 4.85, z: 0, front: 17.1, back: 18.7, thickness: 0.06 },
  { y: 5.02, z: 0, front: 17.7, back: 18.75, thickness: 0.04 },
]

export const f4E = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[1.7, 3.2, 10.8].map((x) => bodySeam({ sections: fuselage }, x)),
        ...[4.4, 5.7].map((x) => bodySeam({ sections: canopy }, x)),
        ...wingSeams(fin, [[1, 0.83], [2.5, 0.63], [2.5, 1]]),
      ],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.42, z: side * 0.86 }),
        ...[wing, tailplane].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[5.51, 0.3, 2.71, 1.33], [6.4, 0.3, 2.71, 1.33]], shape: 4, rake: 0.38, z: side * 0.88 })],
      seams: [
        ...wingSeams(wing, [[1, 0.07], [2, 0.14]], side),
        ...wingSeams(wing, [[1.02, 0.87], [1.98, 0.67]], side),
        ...wingSeams(wing, [[2, 0], [2, 1]], side),
        ...wingSeams(wing, [[1.5, 0.77], [1.5, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[13.9, 0.46, 2.2, 1.16], [14.7, 0.42, 2.1, 1.23], [15.5, 0.34, 2, 1.32]], side * 0.6)),
    ...both((side) => gear(4.9, 0.28, side * 0.14, 0.16, [5, 1.4, 0])),
    ...both((side) => gear(11.1, 0.42, side * 2.72, 0.24, [10.9, 1.5, side * 2.35])),
  )

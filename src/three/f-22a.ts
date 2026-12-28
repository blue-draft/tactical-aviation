import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/f-22a.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.01, 2.06, 2.04, 1.5],
  [1.2, 0.33, 2.32, 1.77, 1.5],
  [2.4, 0.62, 2.54, 1.6, 1.5],
  [4, 0.86, 2.79, 1.38, 1.5],
  [5.2, 1, 2.97, 1.28, 1.55],
  [6.6, 1.05, 3.12, 1.24, 1.7],
  [9, 1.2, 3.13, 1.23, 2],
  [12, 1.3, 2.95, 1.22, 2.5],
  [16.4, 1.24, 2.6, 1.44, 3.5],
]
const intake: Section[] = [
  [5.6, 0.42, 2.5, 1.25, 3.5],
  [7, 0.6, 2.52, 1.23, 3.2],
  [8.8, 0.76, 2.5, 1.23, 3],
  [12, 0.85, 2.48, 1.25, 3],
  [15, 0.75, 2.4, 1.38, 3],
  [16.6, 0.2, 2.25, 1.8, 2.5],
]
const canopy: Section[] = [
  [3, 0.03, 2.7, 2.6],
  [3.8, 0.4, 3.2, 2.55],
  [4.7, 0.5, 3.41, 2.6],
  [5.4, 0.48, 3.41, 2.7],
  [6.2, 0.28, 3.27, 2.85],
  [6.9, 0.03, 3.13, 3.04],
]
const wing: Station[] = [
  { y: 2.3, z: 0.9, front: 7.6, back: 16, thickness: 0.34 },
  { y: 2.29, z: 2, front: 8.6, back: 16.03, thickness: 0.33 },
  { y: 2.18, z: 6.1, front: 12.31, back: 14.75, thickness: 0.1 },
  { y: 2.17, z: 6.4, front: 12.6, back: 14.42, thickness: 0.07 },
  { y: 2.17, z: 6.78, front: 12.95, back: 14, thickness: 0.04 },
]
const tailplane: Station[] = [
  { y: 2.21, z: 1.25, front: 13.96, back: 16.7, thickness: 0.16 },
  { y: 2.2, z: 1.7, front: 14.32, back: 18, thickness: 0.15 },
  { y: 2.17, z: 3.5, front: 16.1, back: 18.92, thickness: 0.08 },
  { y: 2.15, z: 4.42, front: 17.1, back: 18, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.3, z: 1.88, front: 12.2, back: 17.16, thickness: 0.2 },
  { y: 2.7, z: 2.07, front: 12.7, back: 17.35, thickness: 0.18 },
  { y: 2.9, z: 2.17, front: 13.4, back: 17.44, thickness: 0.17 },
  { y: 4.1, z: 2.74, front: 14.67, back: 18, thickness: 0.09 },
  { y: 5.08, z: 3.2, front: 15.7, back: 16.9, thickness: 0.03 },
]

export const f22A = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage })],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [...[2.2, 8.4, 12.6].map((x) => bodySeam({ sections: fuselage }, x))],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.9, z: side * 1.33 }),
        ...[wing, tailplane, fin].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[5.62, 0.34, 2.42, 1.34], [7, 0.34, 2.42, 1.34]], shape: 3.5, rake: 0.82, z: side * 1.33 })],
      seams: [
        ...wingSeams(wing, [[1, 0.08], [2, 0.16]], side),
        ...wingSeams(wing, [[1, 0.77], [2, 0.65], [3.6, 0.72]], side),
        ...wingSeams(wing, [[1.6, 0.72], [1.6, 1]], side),
        ...wingSeams(fin, [[2.1, 0.76], [2.95, 0.58], [2.95, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[16.3, 0.52, 2.58, 1.5, 7], [17.2, 0.5, 2.44, 1.68, 7], [18.2, 0.44, 2.3, 1.84, 8]], side * 0.74)),
    ...both((side) => gear(5.2, 0.3, side * 0.115, 0.14, [5.3, 1.5, 0])),
    ...both((side) => gear(11.3, 0.46, side * 1.62, 0.28, [11.1, 1.5, side * 1.35])),
  )

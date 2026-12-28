import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/f-15c.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.01, 2.03, 2.01],
  [0.5, 0.2, 2.2, 1.84],
  [1.1, 0.39, 2.37, 1.69],
  [2.4, 0.62, 2.58, 1.49],
  [4, 0.76, 2.8, 1.38],
  [6, 0.78, 2.97, 1.37],
  [7.2, 0.77, 3.04, 1.45],
  [9, 0.66, 3.09, 1.6],
  [11.4, 0.42, 3.03, 2],
  [14, 0.2, 2.92, 2.3],
  [15.8, 0.05, 2.8, 2.5],
]
const middle: Section[] = [
  [6.6, 0.75, 2.6, 1.5, 5],
  [8.5, 1.1, 2.82, 1.12, 6],
  [12.5, 1.25, 2.87, 1.14, 6],
  [15, 1.3, 2.82, 1.3, 4.5],
  [16.45, 1.3, 2.72, 1.45, 3],
]
const intake: Section[] = [
  [5.35, 0.61, 2.78, 1.2, 8],
  [7, 0.62, 2.84, 1.13, 8],
  [12.5, 0.62, 2.86, 1.14, 6],
  [14.8, 0.45, 2.78, 1.4, 4],
  [16.3, 0.2, 2.6, 1.9, 3],
]
const boom: Section[] = [
  [13.6, 0.12, 2.6, 2.2],
  [15.2, 0.32, 2.62, 1.95],
  [17, 0.32, 2.5, 2],
  [18.1, 0.17, 2.35, 2.12],
]
const canopy: Section[] = [
  [3.6, 0.03, 2.8, 2.72],
  [4.2, 0.39, 3.29, 2.7],
  [5, 0.52, 3.6, 2.75],
  [5.7, 0.5, 3.57, 2.85],
  [6.5, 0.3, 3.3, 2.9],
  [7.1, 0.04, 3.07, 2.98],
]
const wing: Station[] = [
  { y: 2.73, z: 1.4, front: 8.68, back: 14.7, thickness: 0.34 },
  { y: 2.72, z: 1.9, front: 9.2, back: 14.77, thickness: 0.33 },
  { y: 2.64, z: 6.2, front: 13.7, back: 15.45, thickness: 0.1 },
  { y: 2.635, z: 6.4, front: 14.07, back: 15.32, thickness: 0.07 },
  { y: 2.63, z: 6.525, front: 14.3, back: 15.2, thickness: 0.04 },
]
const tailplane: Station[] = [
  { y: 2.21, z: 1.75, front: 15.86, back: 18, thickness: 0.14 },
  { y: 2.17, z: 4, front: 18.06, back: 19.43, thickness: 0.06 },
  { y: 2.165, z: 4.2, front: 18.25, back: 19.35, thickness: 0.05 },
  { y: 2.16, z: 4.3, front: 18.35, back: 19.25, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.4, z: 1.96, front: 13.2, back: 17.88, thickness: 0.2 },
  { y: 2.85, z: 1.96, front: 13.9, back: 17.98, thickness: 0.18 },
  { y: 3.05, z: 1.96, front: 14.9, back: 18.02, thickness: 0.17 },
  { y: 5.4, z: 1.96, front: 17.09, back: 18.45, thickness: 0.07 },
  { y: 5.63, z: 1.96, front: 17.3, back: 18.4, thickness: 0.05 },
]

export const f15C = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), bodyGeometry({ sections: middle })],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[1.7, 3.4].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 4.6),
      ],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.95, z: side * 1.33 }),
        bodyGeometry({ sections: boom, z: side * 1.76 }),
        ...[wing, tailplane, fin].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[5.37, 0.53, 2.69, 1.3], [7, 0.53, 2.69, 1.3]], shape: 8, rake: 0.86, z: side * 1.33 })],
      seams: [
        ...[7.6, 9.6].map((x) => bodySeam({ sections: intake, z: side * 1.33 }, x)),
        ...wingSeams(wing, [[1, 0.8], [1.7, 0.72], [1.7, 1]], side),
        ...wingSeams(wing, [[1.28, 0.77], [1.28, 1]], side),
        ...wingSeams(fin, [[2.1, 1], [2.1, 0.71], [2.9, 0.5], [2.9, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[16.3, 0.55, 2.68, 1.48], [17, 0.52, 2.6, 1.58], [17.8, 0.43, 2.5, 1.72]], side * 0.75)),
    gear(5.6, 0.28, 0, 0.2, [5.6, 1.5, 0.14]),
    ...both((side) => gear(11, 0.44, side * 1.375, 0.26, [10.8, 1.4, side * 1.6])),
  )

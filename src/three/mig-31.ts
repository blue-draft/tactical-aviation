import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/mig-31.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0.9, 0.02, 2.17, 2.13],
  [1.5, 0.27, 2.35, 1.94],
  [2.2, 0.47, 2.51, 1.78],
  [3.6, 0.7, 2.73, 1.57],
  [5.2, 0.86, 2.91, 1.43],
  [7.4, 0.92, 3.1, 1.35],
  [10.4, 0.84, 3.18, 1.45],
  [13, 0.55, 3.14, 1.8],
  [19.6, 0.1, 2.94, 2.4],
]
const middle: Section[] = [
  [7.7, 0.85, 2.9, 1.55, 5],
  [10, 1.2, 3.02, 1.31, 6],
  [15, 1.35, 2.98, 1.29, 6],
  [18, 1.34, 2.92, 1.37, 4.5],
  [19.5, 1.3, 2.88, 1.44, 3.2],
]
const intake: Section[] = [
  [7, 0.45, 3, 1.38, 8],
  [9.8, 0.5, 3.02, 1.3, 8],
  [13.5, 0.5, 2.98, 1.28, 7],
  [17, 0.4, 2.86, 1.42, 5],
  [19.2, 0.15, 2.6, 1.8, 3],
]
const canopy: Section[] = [
  [4.65, 0.03, 2.87, 2.79],
  [5.3, 0.38, 3.24, 2.7],
  [6, 0.52, 3.41, 2.75],
  [6.9, 0.49, 3.43, 2.85],
  [7.7, 0.28, 3.29, 2.95],
  [8.4, 0.03, 3.16, 3.08],
]
const wing: Station[] = [
  { y: 2.9, z: 1.4, front: 8.6, back: 16.84, thickness: 0.3 },
  { y: 2.89, z: 1.7, front: 9.6, back: 16.88, thickness: 0.3 },
  { y: 2.87, z: 1.95, front: 10.9, back: 16.92, thickness: 0.29 },
  { y: 2.585, z: 6.5, front: 15.21, back: 17.5, thickness: 0.08 },
  { y: 2.57, z: 6.73, front: 15.6, back: 17.4, thickness: 0.04 },
]
const tailplane: Station[] = [
  { y: 2.02, z: 1.4, front: 16.76, back: 20.24, thickness: 0.16 },
  { y: 2.03, z: 4.2, front: 20.9, back: 22.69, thickness: 0.06 },
  { y: 2.03, z: 4.4, front: 21.2, back: 22.5, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.7, z: 1.55, front: 14.2, back: 19.87, thickness: 0.2 },
  { y: 3.02, z: 1.58, front: 14.9, back: 19.93, thickness: 0.19 },
  { y: 3.2, z: 1.6, front: 16, back: 19.96, thickness: 0.18 },
  { y: 5.95, z: 1.88, front: 18.9, back: 20.4, thickness: 0.06 },
  { y: 6.15, z: 1.9, front: 19.4, back: 20.4, thickness: 0.04 },
]
const ventral: Station[] = [
  { y: 1.6, z: 1.58, front: 16.3, back: 18.5, thickness: 0.07 },
  { y: 1.42, z: 1.63, front: 16.6, back: 18.6, thickness: 0.07 },
  { y: 0.95, z: 1.78, front: 18.2, back: 19.2, thickness: 0.03 },
]

export const mig31 = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), bodyGeometry({ sections: middle })],
      glass: [bodyGeometry({ sections: canopy })],
      strut: [rod([0, 2.15, 0], [1, 2.15, 0], 0.025)],
      seams: [
        ...[3.4, 4.4].map((x) => bodySeam({ sections: fuselage }, x)),
        ...[5.65, 6.8].map((x) => bodySeam({ sections: canopy }, x)),
      ],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 1.1, z: side * 1.42 }),
        ...[wing, tailplane, fin, ventral].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[7.02, 0.37, 2.92, 1.47], [8.6, 0.37, 2.92, 1.47]], shape: 8, rake: 1.02, z: side * 1.42 })],
      seams: [
        ...[9.8, 12.4, 15.2].map((x) => bodySeam({ sections: intake, z: side * 1.42 }, x)),
        ...wingSeams(wing, [[2.1, 0.78], [2.95, 0.6]], side),
        ...wingSeams(wing, [[2.4, 0.74], [2.4, 1]], side),
        ...wingSeams(fin, [[2, 0.81], [2.7, 0.58], [2.7, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[19.4, 0.62, 2.9, 1.42], [20.4, 0.58, 2.84, 1.5], [21.4, 0.49, 2.75, 1.6]], side * 0.71)),
    ...both((side) => gear(6.9, 0.36, side * 0.18, 0.2, [7, 1.6, 0])),
    ...[13.5, 14.6].flatMap((x) => both((side) => gear(x, 0.48, side * 1.82, 0.32, [14.05, 1.5, side * 1.4]))),
  )

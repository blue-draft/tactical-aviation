import { assemble, both, gear, propeller, tailWheel } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/yak-3.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 1.56, 1.52],
  [0.2, 0.23, 1.77, 1.32],
  [0.65, 0.36, 1.92, 1.18],
  [1.1, 0.375, 1.95, 1.1],
  [2.4, 0.42, 2.02, 1.03],
  [4.4, 0.42, 2.09, 1.02],
  [6.1, 0.28, 1.99, 1.1],
  [8.1, 0.06, 1.7, 1.4],
  [8.35, 0.02, 1.62, 1.5],
]
const canopy: Section[] = [
  [3.5, 0.05, 2.09, 2],
  [3.8, 0.25, 2.29, 1.9],
  [4.2, 0.31, 2.38, 1.9],
  [4.8, 0.26, 2.33, 1.9],
  [5.5, 0.03, 2.06, 1.98],
]
const cooler: Section[] = [
  [4.45, 0.24, 1.13, 0.93],
  [4.8, 0.3, 1.2, 0.9],
  [5.7, 0.27, 1.25, 0.91],
  [6.3, 0.16, 1.25, 1.1],
]
const wing: Station[] = [
  { y: 1.12, z: 0.3, front: 1.94, back: 4.42, thickness: 0.3 },
  { y: 1.21, z: 1.1, front: 2.25, back: 4.27, thickness: 0.26 },
  { y: 1.63, z: 4.1, front: 2.69, back: 3.7, thickness: 0.12 },
  { y: 1.67, z: 4.4, front: 2.77, back: 3.61, thickness: 0.08 },
  { y: 1.7, z: 4.6, front: 3.02, back: 3.36, thickness: 0.03 },
]
const tailplane: Station[] = [
  { y: 1.79, z: 0, front: 6.68, back: 7.96, thickness: 0.11 },
  { y: 1.8, z: 1.3, front: 7.01, back: 7.9, thickness: 0.06 },
  { y: 1.8, z: 1.55, front: 7.1, back: 7.8, thickness: 0.04 },
  { y: 1.8, z: 1.7, front: 7.3, back: 7.58, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 1.38, z: 0, front: 7.7, back: 8.15, thickness: 0.05 },
  { y: 1.6, z: 0, front: 7, back: 8.5, thickness: 0.11 },
  { y: 1.8, z: 0, front: 6.5, back: 8.48, thickness: 0.13 },
  { y: 1.98, z: 0, front: 7.2, back: 8.44, thickness: 0.1 },
  { y: 2.18, z: 0, front: 7.35, back: 8.34, thickness: 0.07 },
  { y: 2.31, z: 0, front: 7.49, back: 8.2, thickness: 0.05 },
  { y: 2.42, z: 0, front: 7.76, back: 7.86, thickness: 0.02 },
]

export const yak3 = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin), bodyGeometry({ sections: cooler, shape: 3 })],
      glass: [bodyGeometry({ sections: canopy })],
      black: [bodyGeometry({ sections: [[4.44, 0.2, 1.1, 0.96], [4.8, 0.2, 1.1, 0.96]], shape: 3 })],
      seams: [
        ...[0.65, 2.5, 6].map((x) => bodySeam({ sections: fuselage }, x)),
        ...[4, 4.7].map((x) => bodySeam({ sections: canopy }, x)),
        ...wingSeams(fin, [[1.3, 0.65], [5, 0.4]]),
      ],
    },
    propeller(0.5, 1.54, 1.5, 3, 'down'),
    tailWheel(7.25, 0.9, [7.15, 1.3, 0]),
    ...both((side) => ({
      skin: [
        ...[wing, tailplane].map((stations) => wingGeometry(stations, side)),
      ],
      // Вихлопні патрубки.
      dark: [rod([1, 1.76, side * 0.32], [2.3, 1.76, side * 0.35], 0.04)],
      seams: [
        ...wingSeams(wing, [[1, 0.68], [2.4, 0.7]], side),
        ...wingSeams(wing, [[1.4, 0.7], [1.4, 1]], side),
        ...wingSeams(tailplane, [[0.1, 0.64], [2, 0.55]], side),
      ],
    })),
    ...both((side) => gear(2, 0.3, side * 1.3, 0.18, [2.1, 1.2, side * 1.42])),
  )

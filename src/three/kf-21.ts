import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/kf-21.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 1.92, 1.88, 1.5],
  [1.2, 0.31, 2.2, 1.6, 1.5],
  [2.4, 0.6, 2.43, 1.43, 1.5],
  [4.8, 0.86, 2.84, 1.2, 1.55],
  [6.4, 0.92, 3.03, 1.12, 1.7],
  [9, 1.02, 3.03, 1.13, 2.1],
  [12, 1.1, 2.79, 1.16, 2.6],
  [15, 1.03, 2.5, 1.45, 3.2],
]
const intake: Section[] = [
  [5.2, 0.36, 2.38, 1.22, 3.2],
  [6.4, 0.5, 2.42, 1.15, 3],
  [7.6, 0.62, 2.4, 1.13, 3],
  [11, 0.66, 2.34, 1.14, 3],
  [13.5, 0.42, 2.25, 1.36, 3],
  [14.8, 0.12, 2.1, 1.75, 2.5],
]
const canopy: Section[] = [
  [2.8, 0.03, 2.52, 2.42],
  [3.5, 0.37, 2.97, 2.4],
  [4.4, 0.48, 3.19, 2.45],
  [5.1, 0.46, 3.21, 2.55],
  [5.8, 0.28, 3.13, 2.75],
  [6.5, 0.03, 3.03, 2.95],
]
const wing: Station[] = [
  { y: 2.19, z: 0.9, front: 6.69, back: 13.45, thickness: 0.32 },
  { y: 2.18, z: 1.7, front: 7.4, back: 13.42, thickness: 0.3 },
  { y: 2.14, z: 5.2, front: 10.5, back: 12.23, thickness: 0.08 },
  { y: 2.13, z: 5.6, front: 10.9, back: 11.9, thickness: 0.04 },
]
const tailplane: Station[] = [
  { y: 2.14, z: 1.1, front: 12.37, back: 15.8, thickness: 0.15 },
  { y: 2.1, z: 2.9, front: 14.26, back: 16.9, thickness: 0.07 },
  { y: 2.09, z: 3.6, front: 15, back: 16.1, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.3, z: 1.45, front: 10.9, back: 15.1, thickness: 0.18 },
  { y: 2.7, z: 1.615, front: 11.2, back: 15.28, thickness: 0.17 },
  { y: 2.9, z: 1.7, front: 12, back: 15.38, thickness: 0.16 },
  { y: 3.7, z: 2.02, front: 12.89, back: 15.8, thickness: 0.1 },
  { y: 4.7, z: 2.43, front: 14, back: 15.1, thickness: 0.03 },
]

export const kf21 = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage })],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [2.2, 7.6, 10.8, 13.2].map((x) => bodySeam({ sections: fuselage }, x)),
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.6, z: side * 1.1 }),
        ...[wing, tailplane, fin].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[5.21, 0.28, 2.29, 1.31], [6.2, 0.28, 2.29, 1.31]], shape: 3.2, rake: 0.54, z: side * 1.11 })],
      seams: [
        ...wingSeams(wing, [[1, 0.09], [2, 0.16]], side),
        ...wingSeams(wing, [[1, 0.78], [2, 0.66]], side),
        ...wingSeams(wing, [[1.55, 0.74], [1.55, 1]], side),
        ...wingSeams(fin, [[2.1, 0.76], [3, 0.55], [3, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[15, 0.44, 2.4, 1.5], [15.7, 0.42, 2.36, 1.53], [16.3, 0.34, 2.28, 1.62]], side * 0.54)),
    ...both((side) => gear(4.6, 0.29, side * 0.1, 0.14, [4.7, 1.3, 0])),
    ...both((side) => gear(10, 0.42, side * 1.6, 0.27, [9.8, 1.35, side * 1.25])),
  )

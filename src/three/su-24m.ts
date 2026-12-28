import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/su-24m.tsx`. Перерізи між видами приблизні. Крило розкладене. */
const fuselage: Section[] = [
  [0, 0.02, 2.23, 2.19, 2],
  [0.93, 0.43, 2.56, 1.95, 2],
  [1.94, 0.69, 2.88, 1.72, 2.1],
  [2.9, 0.86, 3.12, 1.56, 2.4],
  [4.4, 1, 3.45, 1.42, 2.8],
  [5.3, 1.04, 3.86, 1.42, 3],
  [6, 1.05, 3.93, 1.42, 3],
  [8.9, 1.15, 3.67, 1.42, 3.4],
  [12, 1.3, 3.65, 1.42, 3.6],
  [16, 1.4, 3.65, 1.45, 3.6],
  [19, 1.4, 3.6, 1.56, 3.4],
  [21.2, 1.15, 3.4, 1.69, 3],
]
const intake: Section[] = [
  [7.17, 0.34, 3.08, 1.72],
  [9, 0.36, 3.1, 1.65],
  [12, 0.34, 3.05, 1.6],
  [16, 0.2, 2.9, 1.8],
]
const canopy: Section[] = [
  [2.83, 0.05, 3.14, 3.02],
  [3.5, 0.6, 3.52, 2.95],
  [4.5, 0.82, 3.97, 3.05],
  [5.1, 0.8, 3.98, 3.2],
  [5.6, 0.66, 3.92, 3.3],
]
const glove: Station[] = [
  { y: 2.95, z: 0.9, front: 6.4, back: 15.2, thickness: 0.34 },
  { y: 2.95, z: 1.09, front: 6.75, back: 15.1, thickness: 0.34 },
  { y: 2.95, z: 2.15, front: 9.26, back: 14.73, thickness: 0.32 },
  { y: 2.94, z: 3, front: 11.28, back: 11.7, thickness: 0.1 },
]
const wing: Station[] = [
  { y: 2.95, z: 1.5, front: 9.75, back: 14.56, thickness: 0.27 },
  { y: 2.94, z: 2.03, front: 10.33, back: 14.58, thickness: 0.27 },
  { y: 2.73, z: 8.67, front: 13.2, back: 14.75, thickness: 0.08 },
  { y: 2.725, z: 8.82, front: 13.5, back: 14.75, thickness: 0.06 },
]
const tailplane: Station[] = [
  { y: 2.7, z: 1, front: 17, back: 21.32, thickness: 0.18 },
  { y: 2.64, z: 4.44, front: 20.86, back: 22.53, thickness: 0.07 },
  { y: 2.635, z: 4.645, front: 21.09, back: 21.35, thickness: 0.04 },
]
const fin: Station[] = [
  { y: 3.4, z: 0, front: 14, back: 20.36, thickness: 0.36 },
  { y: 3.6, z: 0, front: 14.6, back: 20.45, thickness: 0.32 },
  { y: 3.88, z: 0, front: 16.45, back: 20.57, thickness: 0.26 },
  { y: 5.74, z: 0, front: 19.7, back: 21.37, thickness: 0.12 },
  { y: 6.07, z: 0, front: 20.28, back: 21.46, thickness: 0.09 },
  { y: 6.19, z: 0, front: 20.63, back: 21.49, thickness: 0.07 },
]
const ventral: Station[] = [
  { y: 2, z: 1.2, front: 17.1, back: 20.4, thickness: 0.08 },
  { y: 1.13, z: 1.42, front: 17.84, back: 18.3, thickness: 0.04 },
]

export const su24M = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      strut: [rod([-2.06, 2.125, 0], [0.05, 2.21, 0], 0.03)],
      seams: [
        ...[2.51, 6.3, 10.5, 17.2].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 4.5),
        ...wingSeams(fin, [[2, 1], [2, 0.8], [3, 0.72], [3, 1]]),
      ],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, shape: 6, rake: -0.5, z: side * 1.3 }),
        ...[glove, wing, tailplane, ventral].map((stations) => wingGeometry(stations, side)),
      ],
      black: [
        bodyGeometry({ sections: [[7.12, 0.27, 2.99, 1.82], [8, 0.27, 2.99, 1.82]], shape: 6, rake: -0.42, z: side * 1.3 }),
      ],
      seams: [
        ...wingSeams(wing, [[1, 0.14], [2, 0.18]], side),
        ...wingSeams(wing, [[1, 0.76], [2, 0.7]], side),
      ],
    })),
    ...both((side) => nozzle([[21, 0.5, 3.24, 1.79], [21.6, 0.45, 3.16, 1.9], [22.18, 0.37, 3.05, 2.02]], side * 0.6)),
    ...both((side) => gear(4.22, 0.33, side * 0.23, 0.22, [4.4, 1.6, 0])),
    ...both((side) => gear(11.49, 0.475, side * 1.69, 0.24, [12.3, 1.7, side * 1])),
    ...both((side) => gear(11.49, 0.475, side * 2.07, 0.24, [12.3, 1.7, side * 1])),
  )

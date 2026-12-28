import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/tornado-ids.tsx`. Перерізи між видами приблизні. Крило розкладене. */
const fuselage: Section[] = [
  [0.8, 0.02, 1.8, 1.76],
  [1.7, 0.38, 2.17, 1.43],
  [2.9, 0.58, 2.42, 1.29],
  [4.4, 0.72, 2.64, 1.22],
  [6.4, 0.74, 2.86, 1.18],
  [8.5, 0.7, 2.96, 1.18],
  [11, 0.6, 2.91, 1.19],
  [13, 0.4, 2.72, 1.28],
  [14.4, 0.2, 2.5, 1.5],
]
const middle: Section[] = [
  [8.8, 0.75, 2.6, 1.25, 3],
  [12.5, 1.08, 2.62, 1.23, 3],
  [14.15, 1.02, 2.5, 1.36, 2.8],
]
const intake: Section[] = [
  [6.3, 0.5, 2.74, 1.26, 6],
  [8.3, 0.6, 2.76, 1.22, 5],
  [10.4, 0.58, 2.74, 1.2, 4],
  [12.6, 0.38, 2.6, 1.3, 3],
  [14, 0.15, 2.3, 1.6, 2.5],
]
const canopy: Section[] = [
  [3.7, 0.03, 2.58, 2.5],
  [4.3, 0.38, 3.03, 2.46],
  [5.2, 0.52, 3.3, 2.5],
  [6.1, 0.5, 3.33, 2.6],
  [7, 0.31, 3.19, 2.75],
  [7.8, 0.03, 2.96, 2.88],
]
const glove: Station[] = [
  { y: 2.64, z: 1, front: 6.3, back: 12.6, thickness: 0.32 },
  { y: 2.64, z: 1.65, front: 6.95, back: 12.3, thickness: 0.3 },
  { y: 2.64, z: 2.2, front: 8.08, back: 9.6, thickness: 0.18 },
  { y: 2.64, z: 2.3, front: 8.35, back: 9.1, thickness: 0.05 },
]
const wing: Station[] = [
  { y: 2.63, z: 1.4, front: 8.06, back: 11.6, thickness: 0.3 },
  { y: 2.63, z: 1.7, front: 8.2, back: 11.6, thickness: 0.29 },
  { y: 2.59, z: 6.75, front: 10.52, back: 11.75, thickness: 0.08 },
  { y: 2.585, z: 6.955, front: 10.9, back: 11.6, thickness: 0.04 },
]
const tailplane: Station[] = [
  { y: 1.98, z: 0.8, front: 11.33, back: 15.36, thickness: 0.17 },
  { y: 1.93, z: 3.25, front: 15.12, back: 16.72, thickness: 0.06 },
  { y: 1.925, z: 3.4, front: 15.35, back: 16.5, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.6, z: 0, front: 9.2, back: 14.6, thickness: 0.3 },
  { y: 2.92, z: 0, front: 9.95, back: 14.71, thickness: 0.28 },
  { y: 3.12, z: 0, front: 11.2, back: 14.77, thickness: 0.26 },
  { y: 5.75, z: 0, front: 13.7, back: 15.65, thickness: 0.09 },
  { y: 5.95, z: 0, front: 14.2, back: 15.7, thickness: 0.05 },
]

export const tornadoIDS = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), bodyGeometry({ sections: middle }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      strut: [rod([0, 1.78, 0], [0.9, 1.78, 0], 0.025)],
      seams: [
        ...[2.6, 3.5].map((x) => bodySeam({ sections: fuselage }, x)),
        ...[4.65, 6.1].map((x) => bodySeam({ sections: canopy }, x)),
        ...wingSeams(fin, [[1.1, 0.83], [2.63, 0.62], [2.63, 1]]),
      ],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.8, z: side * 1.18 }),
        ...[glove, wing, tailplane].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[6.32, 0.41, 2.65, 1.35], [7.6, 0.41, 2.65, 1.35]], shape: 6, rake: 0.72, z: side * 1.19 })],
      seams: [
        bodySeam({ sections: intake, z: side * 1.18 }, 10.4),
        ...wingSeams(wing, [[1.15, 0.12], [2, 0.24]], side),
        ...wingSeams(wing, [[1.15, 0.82], [2, 0.65]], side),
        ...wingSeams(wing, [[1.55, 0.74], [1.55, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[14, 0.45, 2.39, 1.45], [14.8, 0.44, 2.38, 1.44], [15.6, 0.37, 2.3, 1.51]], side * 0.5)),
    ...both((side) => gear(4.9, 0.3, side * 0.14, 0.16, [5, 1.4, 0])),
    ...both((side) => gear(11, 0.42, side * 1.55, 0.26, [10.8, 1.4, side * 1.15])),
  )

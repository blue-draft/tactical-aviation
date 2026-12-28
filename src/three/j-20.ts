import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/j-20.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.01, 1.99, 1.97, 1.5],
  [1.2, 0.32, 2.28, 1.66, 1.5],
  [2.6, 0.66, 2.52, 1.42, 1.5],
  [4.3, 0.86, 2.79, 1.25, 1.5],
  [6, 1, 3.03, 1.13, 1.55],
  [7.6, 1.03, 3.16, 1.1, 1.7],
  [10, 1.1, 3.15, 1.1, 2],
  [13, 1.3, 2.96, 1.11, 2.5],
  [19.1, 1.22, 2.55, 1.44, 3],
]
const intake: Section[] = [
  [6.6, 0.42, 2.5, 1.2, 3.2],
  [8, 0.52, 2.55, 1.14, 3],
  [9.6, 0.6, 2.55, 1.11, 3],
  [13, 0.7, 2.5, 1.13, 3],
  [17, 0.62, 2.4, 1.36, 3],
  [18.9, 0.2, 2.2, 1.8, 2.5],
]
const boom: Section[] = [
  [15.8, 0.06, 2.1, 1.94],
  [17, 0.19, 2.16, 1.84],
  [20.4, 0.14, 2.12, 1.88],
  [21.2, 0.03, 2.03, 1.97],
]
const canopy: Section[] = [
  [3.4, 0.03, 2.7, 2.6],
  [4.1, 0.38, 3.13, 2.56],
  [5, 0.5, 3.35, 2.6],
  [5.8, 0.48, 3.37, 2.7],
  [6.6, 0.29, 3.26, 2.9],
  [7.4, 0.03, 3.15, 3.06],
]
const wing: Station[] = [
  { y: 2.27, z: 0.9, front: 9.24, back: 18.4, thickness: 0.36 },
  { y: 2.26, z: 1.95, front: 10.46, back: 18.4, thickness: 0.35 },
  { y: 2.18, z: 6.2, front: 15.4, back: 17.2, thickness: 0.08 },
  { y: 2.17, z: 6.505, front: 15.8, back: 16.9, thickness: 0.04 },
]
const canard: Station[] = [
  { y: 2.32, z: 1.25, front: 7.07, back: 10.05, thickness: 0.14 },
  { y: 2.4, z: 1.7, front: 7.5, back: 10.3, thickness: 0.13 },
  { y: 2.75, z: 3.6, front: 9.31, back: 10.9, thickness: 0.05 },
  { y: 2.81, z: 3.9, front: 9.6, back: 10.5, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.2, z: 1.84, front: 15.6, back: 19.4, thickness: 0.2 },
  { y: 2.7, z: 2, front: 16.05, back: 19.72, thickness: 0.18 },
  { y: 2.86, z: 2.05, front: 16.6, back: 19.82, thickness: 0.17 },
  { y: 3.8, z: 2.35, front: 17.63, back: 20.4, thickness: 0.1 },
  { y: 4.69, z: 2.63, front: 18.6, back: 19.6, thickness: 0.03 },
]
const ventral: Station[] = [
  { y: 1.8, z: 1.5, front: 16.3, back: 19.7, thickness: 0.08 },
  { y: 1.5, z: 1.66, front: 16.8, back: 19.45, thickness: 0.07 },
  { y: 0.92, z: 2.03, front: 18, back: 19, thickness: 0.03 },
]

export const j20 = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage })],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [...[2.4, 9.8, 13, 16.4].map((x) => bodySeam({ sections: fuselage }, x))],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.7, z: side * 1.26 }),
        bodyGeometry({ sections: boom, z: side * 1.9 }),
        ...[wing, canard, fin, ventral].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[6.61, 0.34, 2.42, 1.29], [7.8, 0.34, 2.42, 1.29]], shape: 3.2, rake: 0.64, z: side * 1.26 })],
      seams: [
        ...wingSeams(wing, [[1, 0.07], [2, 0.16]], side),
        ...wingSeams(wing, [[1, 0.81], [2, 0.67]], side),
        ...wingSeams(wing, [[1.5, 0.76], [1.5, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[19, 0.53, 2.5, 1.44], [19.8, 0.48, 2.4, 1.52], [20.6, 0.4, 2.3, 1.62]], side * 0.66)),
    ...both((side) => gear(6.2, 0.34, side * 0.13, 0.16, [6.3, 1.4, 0])),
    ...both((side) => gear(13.6, 0.48, side * 1.6, 0.28, [13.4, 1.4, side * 1.35])),
  )

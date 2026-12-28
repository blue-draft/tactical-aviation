import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/f-104g.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.01, 1.67, 1.65],
  [1.6, 0.19, 1.81, 1.44],
  [3.6, 0.5, 2.12, 1.06],
  [5.6, 0.73, 2.4, 0.92],
  [8, 0.8, 2.54, 0.93],
  [12, 0.78, 2.52, 0.97],
  [15.2, 0.58, 2.36, 1.24],
]
const intake: Section[] = [
  [6.2, 0.5, 2.2, 1.3],
  [8, 0.57, 2.23, 1.23],
  [10.4, 0.46, 2.15, 1.31],
  [12.4, 0.12, 1.9, 1.55],
]
const cone: Section[] = [
  [5.75, 0.01, 1.77, 1.75],
  [6.4, 0.17, 1.97, 1.55],
]
const canopy: Section[] = [
  [3.9, 0.03, 2.18, 2.1],
  [4.4, 0.31, 2.57, 2.1],
  [5.1, 0.44, 2.79, 2.15],
  [5.7, 0.41, 2.82, 2.25],
  [6.2, 0.24, 2.7, 2.35],
  [6.6, 0.03, 2.52, 2.44],
]
const wing: Station[] = [
  { y: 1.89, z: 0.6, front: 7.79, back: 11.57, thickness: 0.13 },
  { y: 1.43, z: 3.2, front: 9.2, back: 10.7, thickness: 0.06 },
  { y: 1.41, z: 3.315, front: 9.35, back: 10.7, thickness: 0.04 },
]
const tailplane: Station[] = [
  { y: 4, z: 0, front: 13.6, back: 16.1, thickness: 0.12 },
  { y: 3.99, z: 1.6, front: 15.11, back: 16.66, thickness: 0.05 },
  { y: 3.99, z: 1.8, front: 15.3, back: 16.4, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.3, z: 0, front: 11.6, back: 15.99, thickness: 0.2 },
  { y: 2.42, z: 0, front: 12.3, back: 16.03, thickness: 0.19 },
  { y: 2.6, z: 0, front: 13.4, back: 16.08, thickness: 0.18 },
  { y: 3.9, z: 0, front: 14.69, back: 16.5, thickness: 0.1 },
  { y: 4.11, z: 0, front: 14.9, back: 16.4, thickness: 0.07 },
]
const ventral: Station[] = [
  { y: 1.2, z: 0, front: 11.9, back: 14.75, thickness: 0.08 },
  { y: 1.05, z: 0, front: 12.2, back: 14.6, thickness: 0.08 },
  { y: 0.72, z: 0, front: 13, back: 14.2, thickness: 0.04 },
]

export const f104G = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin), wingGeometry(ventral)],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[2.9, 8, 10.8, 13.2].map((x) => bodySeam({ sections: fuselage }, x)),
        ...[4.65, 5.7].map((x) => bodySeam({ sections: canopy }, x)),
        ...wingSeams(fin, [[1.2, 0.82], [2.9, 0.74]]),
      ],
    },
    nozzle([[14.9, 0.53, 2.31, 1.28], [15.4, 0.51, 2.29, 1.31], [15.9, 0.44, 2.24, 1.38]]),
    gear(5.9, 0.27, 0, 0.18, [5.9, 1, 0.12]),
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, z: side * 0.66 }),
        ...[wing, tailplane].map((stations) => wingGeometry(stations, side)),
      ],
      dark: [bodyGeometry({ sections: cone, z: side * 0.88 })],
      black: [bodyGeometry({ sections: [[6.19, 0.42, 2.11, 1.39], [6.9, 0.42, 2.11, 1.39]], z: side * 0.67 })],
      seams: [
        ...wingSeams(wing, [[0.15, 0.13], [1, 0.22]], side),
        ...wingSeams(wing, [[0.15, 0.78], [1, 0.72]], side),
        ...wingSeams(tailplane, [[0.05, 0.8], [1.9, 0.72]], side),
      ],
    })),
    ...both((side) => gear(10.4, 0.36, side * 1.22, 0.24, [9.8, 1.25, side * 0.6])),
  )

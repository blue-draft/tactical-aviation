import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/me-262a.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.05, 1.7, 1.5],
  [0.4, 0.3, 1.91, 1.27],
  [1.2, 0.45, 2.08, 1.15],
  [2.2, 0.55, 2.16, 1.09],
  [3.7, 0.66, 2.29, 1.06],
  [5, 0.65, 2.31, 1.06],
  [6.8, 0.54, 2.28, 1.2],
  [8.6, 0.34, 2.09, 1.42],
  [9.9, 0.13, 1.92, 1.6],
  [10.35, 0.03, 1.86, 1.75],
]
const engine: Section[] = [
  [2.9, 0.37, 1.63, 0.93],
  [3.6, 0.46, 1.73, 0.83],
  [5.3, 0.46, 1.72, 0.84],
  [6.55, 0.31, 1.52, 1.02],
]
const hub: Section[] = [
  [2.78, 0.01, 1.29, 1.27],
  [3.1, 0.12, 1.4, 1.16],
]
const canopy: Section[] = [
  [3.9, 0.03, 2.32, 2.24],
  [4.3, 0.26, 2.66, 2.2],
  [4.9, 0.34, 2.8, 2.2],
  [5.6, 0.26, 2.67, 2.2],
  [6.3, 0.03, 2.33, 2.25],
]
const wing: Station[] = [
  { y: 1.35, z: 0.4, front: 3.87, back: 6.59, thickness: 0.34 },
  { y: 1.41, z: 1, front: 4.1, back: 6.63, thickness: 0.31 },
  { y: 1.87, z: 5.8, front: 5.86, back: 6.9, thickness: 0.13 },
  { y: 1.905, z: 6.15, front: 6.1, back: 6.83, thickness: 0.08 },
  { y: 1.92, z: 6.3, front: 6.35, back: 6.58, thickness: 0.03 },
]
const tailplane: Station[] = [
  { y: 2.31, z: 0, front: 8.84, back: 9.99, thickness: 0.14 },
  { y: 2.34, z: 1.7, front: 9.37, back: 10.1, thickness: 0.07 },
  { y: 2.34, z: 1.96, front: 9.7, back: 9.95, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 1.95, z: 0, front: 8, back: 10.28, thickness: 0.18 },
  { y: 2.12, z: 0, front: 8.36, back: 10.35, thickness: 0.17 },
  { y: 2.4, z: 0, front: 9.1, back: 10.46, thickness: 0.15 },
  { y: 3, z: 0, front: 9.46, back: 10.6, thickness: 0.11 },
  { y: 3.36, z: 0, front: 9.68, back: 10.5, thickness: 0.07 },
  { y: 3.5, z: 0, front: 9.9, back: 10.15, thickness: 0.03 },
]

export const me262A = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage, shape: 2.2 }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[1.9, 3.4, 7.4, 8.8].map((x) => bodySeam({ sections: fuselage, shape: 2.2 }, x)),
        ...[4.5, 5.4].map((x) => bodySeam({ sections: canopy }, x)),
        ...wingSeams(fin, [[1.1, 0.72], [4, 0.6]]),
      ],
    },
    gear(2, 0.33, 0, 0.2, [2, 1.3, 0.13]),
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: engine, z: side * 2.2 }),
        ...[wing, tailplane].map((stations) => wingGeometry(stations, side)),
      ],
      dark: [bodyGeometry({ sections: hub, z: side * 2.2 })],
      black: [bodyGeometry({ sections: [[2.89, 0.31, 1.56, 1], [3.4, 0.31, 1.56, 1]], z: side * 2.2 })],
      seams: [
        ...[3.5, 5.8].map((x) => bodySeam({ sections: engine, z: side * 2.2 }, x)),
        ...wingSeams(wing, [[1.45, 0.12], [2, 0.16]], side),
        ...wingSeams(wing, [[1.45, 0.76], [2, 0.72]], side),
        ...wingSeams(wing, [[1.5, 0.75], [1.5, 1]], side),
        ...wingSeams(tailplane, [[0.1, 0.68], [1, 0.64]], side),
      ],
    })),
    ...both((side) => nozzle([[6.4, 0.29, 1.51, 1.04], [6.65, 0.27, 1.49, 1.05], [6.9, 0.22, 1.45, 1.07]], side * 2.2)),
    ...both((side) => gear(5.7, 0.42, side * 1.2, 0.23, [5.7, 1.4, side * 1.05])),
  )

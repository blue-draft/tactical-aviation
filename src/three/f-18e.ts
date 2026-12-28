import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/f-18e.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 2.04, 2, 2],
  [1.2, 0.37, 2.34, 1.62, 2],
  [2.4, 0.6, 2.52, 1.36, 2],
  [4.3, 0.73, 2.73, 1.17, 2],
  [6.4, 0.72, 2.97, 1.09, 2],
  [8.4, 0.72, 2.92, 1.06, 2],
  [11.2, 0.84, 2.74, 1.13, 2.1],
  [14, 0.98, 2.61, 1.24, 2.5],
  [16.3, 1.04, 2.5, 1.4, 3],
]
const intake: Section[] = [
  [7.8, 0.44, 2.27, 1.09, 7],
  [10, 0.45, 2.33, 1.13, 5],
  [13, 0.42, 2.31, 1.22, 4],
  [15, 0.26, 2.2, 1.42, 3],
  [16.2, 0.12, 2.1, 1.7, 2.5],
]
const canopy: Section[] = [
  [3.1, 0.03, 2.6, 2.52],
  [3.7, 0.36, 3.05, 2.5],
  [4.6, 0.49, 3.32, 2.55],
  [5.2, 0.47, 3.34, 2.65],
  [6, 0.28, 3.17, 2.75],
  [6.7, 0.03, 2.98, 2.9],
]
const rail: Section[] = [
  [10.7, 0.02, 2.33, 2.29],
  [10.95, 0.09, 2.4, 2.22],
  [13.4, 0.09, 2.4, 2.22],
]
const lex: Station[] = [
  { y: 2.41, z: 0.3, front: 4.6, back: 13.3, thickness: 0.22 },
  { y: 2.41, z: 0.5, front: 4.9, back: 13.3, thickness: 0.22 },
  { y: 2.4, z: 0.86, front: 6, back: 13.3, thickness: 0.22 },
  { y: 2.4, z: 1.4, front: 7.1, back: 13.2, thickness: 0.22 },
  { y: 2.39, z: 1.7, front: 8, back: 13, thickness: 0.2 },
  { y: 2.38, z: 1.9, front: 9.4, back: 10.7, thickness: 0.06 },
]
const wing: Station[] = [
  { y: 2.38, z: 0.9, front: 8.85, back: 13.75, thickness: 0.28 },
  { y: 2.37, z: 1.4, front: 9.1, back: 13.7, thickness: 0.27 },
  { y: 2.34, z: 4.1, front: 10.45, back: 13.44, thickness: 0.15 },
  { y: 2.34, z: 4.14, front: 10.2, back: 13.44, thickness: 0.15 },
  { y: 2.31, z: 6.65, front: 11.37, back: 13.2, thickness: 0.08 },
]
const tailplane: Station[] = [
  { y: 2.02, z: 0.95, front: 14.6, back: 17.16, thickness: 0.15 },
  { y: 1.98, z: 3.25, front: 16.86, back: 18.2, thickness: 0.06 },
  { y: 1.975, z: 3.6, front: 17.2, back: 18.31, thickness: 0.04 },
]
const fin: Station[] = [
  { y: 2.2, z: 0.88, front: 11.3, back: 15.5, thickness: 0.2 },
  { y: 2.6, z: 1.02, front: 11.9, back: 15.62, thickness: 0.18 },
  { y: 4.72, z: 1.765, front: 14.68, back: 15.99, thickness: 0.07 },
  { y: 4.88, z: 1.82, front: 14.95, back: 16, thickness: 0.05 },
]

export const f18E = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage })],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[1.6, 3.1, 13.3].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 4.1),
      ],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 1, z: side * 1.16 }),
        bodyGeometry({ sections: rail, z: side * 6.72 }),
        ...[lex, wing, tailplane, fin].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[7.82, 0.35, 2.18, 1.18], [9.3, 0.35, 2.18, 1.18]], shape: 7, rake: 0.92, z: side * 1.17 })],
      seams: [
        ...wingSeams(wing, [[1, 0.12], [2, 0.18]], side),
        ...wingSeams(wing, [[3, 0.23], [4, 0.27]], side),
        ...wingSeams(wing, [[1, 0.83], [4, 0.74]], side),
        ...wingSeams(wing, [[2, 0], [2, 1]], side),
        ...wingSeams(fin, [[1.1, 1], [1.1, 0.8], [1.55, 0.74], [1.55, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[16.1, 0.43, 2.38, 1.5], [16.9, 0.42, 2.37, 1.5], [17.7, 0.36, 2.3, 1.57]], side * 0.52)),
    ...both((side) => gear(4.9, 0.3, side * 0.14, 0.16, [5, 1.4, 0])),
    ...both((side) => gear(10.9, 0.4, side * 1.65, 0.26, [10.2, 1.4, side * 1.1])),
  )

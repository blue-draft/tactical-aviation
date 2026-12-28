import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/jas-39c.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.01, 1.59, 1.57],
  [0.5, 0.17, 1.76, 1.44],
  [1.1, 0.32, 1.93, 1.33],
  [1.9, 0.47, 2.08, 1.24],
  [3.2, 0.56, 2.27, 1.15],
  [4.8, 0.6, 2.43, 1.04],
  [6, 0.6, 2.5, 0.93],
  [7.5, 0.6, 2.49, 0.9],
  [9.5, 0.6, 2.44, 0.89],
  [12, 0.6, 2.37, 0.98],
  [13.2, 0.57, 2.24, 1.12],
]
const intake: Section[] = [
  [4.8, 0.32, 2.1, 1.03, 4],
  [6, 0.37, 2.16, 0.97, 4],
  [8, 0.36, 2.14, 0.98, 3.6],
  [11.2, 0.2, 2.04, 1.1, 3],
  [13, 0.05, 1.85, 1.45, 2],
]
const canopy: Section[] = [
  [2.65, 0.03, 2.22, 2.14],
  [3.2, 0.33, 2.6, 2.1],
  [3.9, 0.43, 2.87, 2.15],
  [4.4, 0.41, 2.86, 2.25],
  [5, 0.27, 2.72, 2.35],
  [5.6, 0.03, 2.51, 2.42],
]
const rail: Section[] = [
  [9.75, 0.01, 1.63, 1.61],
  [10.1, 0.07, 1.69, 1.55],
  [12.6, 0.07, 1.69, 1.55],
]
const wing: Station[] = [
  { y: 1.67, z: 0.6, front: 7.32, back: 12.45, thickness: 0.26 },
  { y: 1.65, z: 2.44, front: 9.16, back: 12.45, thickness: 0.16 },
  { y: 1.65, z: 2.46, front: 9.06, back: 12.45, thickness: 0.16 },
  { y: 1.62, z: 4.1, front: 10.7, back: 12.45, thickness: 0.07 },
]
const canard: Station[] = [
  { y: 2.1, z: 0.7, front: 4.85, back: 6.76, thickness: 0.1 },
  { y: 2.12, z: 0.95, front: 5.05, back: 6.82, thickness: 0.09 },
  { y: 2.3, z: 2.2, front: 6.35, back: 7.05, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.3, z: 0, front: 8.6, back: 13.2, thickness: 0.2 },
  { y: 2.6, z: 0, front: 10.1, back: 13.17, thickness: 0.18 },
  { y: 3.8, z: 0, front: 11.75, back: 13.03, thickness: 0.1 },
  { y: 4.02, z: 0, front: 12, back: 13.01, thickness: 0.09 },
  { y: 4.5, z: 0, front: 12.35, back: 12.98, thickness: 0.05 },
]

export const jas39C = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      strut: [rod([-0.8, 1.55, 0], [0.1, 1.58, 0], 0.018)],
      seams: [
        ...[1.9, 7.3, 10.9].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 3.4),
        ...wingSeams(fin, [[1, 1], [1, 0.75], [2.9, 0.62], [2.9, 1]]),
      ],
    },
    nozzle([[13.05, 0.54, 2.22, 1.14], [13.55, 0.49, 2.15, 1.22], [14.1, 0.4, 2.07, 1.3]]),
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.22, z: side * 0.72 }),
        bodyGeometry({ sections: rail, z: side * 4.13 }),
        ...[wing, canard].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[4.79, 0.25, 2.02, 1.11], [5.3, 0.25, 2.02, 1.11]], shape: 4, rake: 0.2, z: side * 0.73 })],
      seams: [
        ...wingSeams(wing, [[0, 0.1], [1, 0.13]], side),
        ...wingSeams(wing, [[2, 0.13], [3, 0.2]], side),
        ...wingSeams(wing, [[0.2, 0.83], [2.9, 0.6]], side),
        ...wingSeams(wing, [[2, 0.77], [2, 1]], side),
      ],
    })),
    ...both((side) => gear(3.55, 0.19, side * 0.1, 0.11, [3.6, 1.3, 0])),
    ...both((side) => gear(8.75, 0.33, side * 1.2, 0.2, [8.6, 1.1, side * 0.72])),
  )

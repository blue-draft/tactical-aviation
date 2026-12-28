import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/f-86f.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0.04, 0.42, 1.8, 1.13],
  [0.5, 0.51, 1.92, 1.07],
  [1.7, 0.68, 2.19, 0.95],
  [3.4, 0.77, 2.44, 0.89],
  [5.2, 0.78, 2.59, 0.88],
  [6.6, 0.78, 2.56, 0.9],
  [9, 0.6, 2.38, 1.17],
  [10.42, 0.36, 2.11, 1.48],
]
const canopy: Section[] = [
  [2.4, 0.03, 2.34, 2.26],
  [2.8, 0.31, 2.78, 2.25],
  [3.4, 0.43, 3.04, 2.3],
  [4, 0.4, 3.08, 2.4],
  [4.7, 0.24, 2.92, 2.45],
  [5.4, 0.03, 2.61, 2.53],
]
const wing: Station[] = [
  { y: 1.22, z: 0.4, front: 3.28, back: 6.8, thickness: 0.36 },
  { y: 1.25, z: 0.7, front: 3.5, back: 6.9, thickness: 0.34 },
  { y: 1.635, z: 5.6, front: 7.08, back: 8.65, thickness: 0.13 },
  { y: 1.65, z: 5.85, front: 7.35, back: 8.6, thickness: 0.08 },
  { y: 1.66, z: 5.955, front: 7.65, back: 8.45, thickness: 0.04 },
]
const tailplane: Station[] = [
  { y: 2, z: 0.15, front: 8.5, back: 10.07, thickness: 0.15 },
  { y: 2.31, z: 1.95, front: 9.96, back: 11.28, thickness: 0.07 },
  { y: 2.33, z: 2.05, front: 10.05, back: 11.3, thickness: 0.05 },
  { y: 2.34, z: 2.12, front: 10.25, back: 11.1, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.25, z: 0, front: 6.3, back: 10.45, thickness: 0.2 },
  { y: 2.52, z: 0, front: 7.1, back: 10.52, thickness: 0.19 },
  { y: 2.7, z: 0, front: 8.2, back: 10.56, thickness: 0.18 },
  { y: 4, z: 0, front: 9.43, back: 10.9, thickness: 0.09 },
  { y: 4.29, z: 0, front: 9.7, back: 10.6, thickness: 0.04 },
]

export const f86F = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      // Повітрозабірник у носі: темна вставка замість порожнини.
      black: [bodyGeometry({ sections: [[0.03, 0.35, 1.73, 1.2], [0.6, 0.35, 1.73, 1.2]] })],
      seams: [
        ...[1.7, 5.6, 7.7, 9.2].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 3.15),
        ...wingSeams(fin, [[1.2, 0.83], [2.95, 0.72]]),
      ],
    },
    nozzle([[10.2, 0.34, 2.09, 1.5], [10.4, 0.33, 2.08, 1.51], [10.55, 0.31, 2.06, 1.53]]),
    gear(2.6, 0.28, 0, 0.18, [2.6, 1.2, 0.12]),
    ...both((side) => ({
      skin: [wing, tailplane].map((stations) => wingGeometry(stations, side)),
      seams: [
        ...wingSeams(wing, [[1.05, 0.11], [2, 0.18]], side),
        ...wingSeams(wing, [[1.05, 0.8], [2, 0.72]], side),
        ...wingSeams(wing, [[1.5, 0.75], [1.5, 1]], side),
      ],
    })),
    ...both((side) => gear(6.3, 0.34, side * 1.23, 0.2, [6.3, 1.25, side * 1.05])),
  )

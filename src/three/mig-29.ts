import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/mig-29.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [1, 0.01, 1.73, 1.71],
  [1.3, 0.16, 1.87, 1.6],
  [1.76, 0.325, 2.01, 1.49],
  [2.65, 0.5, 2.22, 1.36],
  [3.7, 0.54, 2.42, 1.41],
  [4.6, 0.56, 2.6, 1.45],
  [6.3, 0.58, 2.86, 1.66],
  [8.3, 0.5, 2.77, 1.7],
  [10.2, 0.38, 2.46, 1.72],
  [13, 0.25, 2.14, 1.72],
  [15.3, 0.2, 1.98, 1.74],
]
const engine: Section[] = [
  [6.55, 0.5, 1.8, 0.84],
  [8.6, 0.52, 1.92, 0.82],
  [10.5, 0.52, 1.98, 0.92],
  [12, 0.51, 2, 0.98],
  [14.25, 0.49, 1.98, 1],
]
const canopy: Section[] = [
  [4.2, 0.02, 2.54, 2.48],
  [4.72, 0.33, 2.92, 2.4],
  [5.2, 0.43, 3.12, 2.48],
  [5.8, 0.38, 3.07, 2.6],
  [6.2, 0.23, 2.98, 2.7],
  [6.55, 0.03, 2.86, 2.8],
]
const wing: Station[] = [
  { y: 1.98, z: 0.3, front: 4.65, back: 12.67, thickness: 0.3 },
  { y: 2, z: 0.5, front: 4.7, back: 12.7, thickness: 0.3 },
  { y: 2, z: 0.84, front: 6.375, back: 12.76, thickness: 0.28 },
  { y: 2, z: 1.3, front: 7.6, back: 12.84, thickness: 0.26 },
  { y: 1.98, z: 1.65, front: 8.3, back: 12.9, thickness: 0.24 },
  { y: 1.95, z: 2, front: 9, back: 12.96, thickness: 0.22 },
  { y: 1.71, z: 5.68, front: 12.314, back: 13.584, thickness: 0.07 },
]
const shelf: Station[] = [
  { y: 1.8, z: 1.3, front: 12.4, back: 15.9, thickness: 0.34 },
  { y: 1.84, z: 1.75, front: 13.2, back: 15.9, thickness: 0.2 },
]
const tailplane: Station[] = [
  { y: 1.86, z: 1.6, front: 13.4, back: 15.94, thickness: 0.14 },
  { y: 1.82, z: 1.95, front: 13.7, back: 16.16, thickness: 0.13 },
  { y: 1.58, z: 3.78, front: 15.86, back: 17.32, thickness: 0.05 },
  { y: 1.56, z: 3.9, front: 16, back: 17.26, thickness: 0.04 },
]
const fin: Station[] = [
  { y: 1.9, z: 1.58, front: 11, back: 15.85, thickness: 0.24 },
  { y: 2.26, z: 1.62, front: 11.95, back: 15.85, thickness: 0.2 },
  { y: 2.6, z: 1.67, front: 12.6, back: 15.85, thickness: 0.18 },
  { y: 3.55, z: 1.78, front: 13.66, back: 15.85, thickness: 0.12 },
  { y: 3.6, z: 1.785, front: 13.71, back: 15.72, thickness: 0.12 },
  { y: 4.45, z: 1.89, front: 14.66, back: 15.72, thickness: 0.07 },
  { y: 4.62, z: 1.91, front: 14.85, back: 15.42, thickness: 0.05 },
  { y: 4.73, z: 1.925, front: 15.1, back: 15.22, thickness: 0.03 },
]

export const mig29 = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage })],
      glass: [bodyGeometry({ sections: canopy })],
      strut: [rod([0, 1.72, 0], [1.05, 1.72, 0], 0.02)],
      seams: [...[2.65, 3.7, 8.2].map((x) => bodySeam({ sections: fuselage }, x)), bodySeam({ sections: canopy }, 4.85)],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: engine, shape: 3, rake: 1.2, z: side * 0.97 }),
        ...[wing, shelf, tailplane, fin].map((stations) => wingGeometry(stations, side)),
      ],
      black: [
        bodyGeometry({ sections: [[6.6, 0.42, 1.72, 0.92], [8.2, 0.42, 1.72, 0.92]], shape: 3, rake: 1, z: side * 0.97 }),
      ],
      seams: [
        ...wingSeams(wing, [[5, 0.12], [6, 0.18]], side),
        ...wingSeams(wing, [[5, 0.74], [5.45, 0.73], [5.45, 1]], side),
        ...wingSeams(wing, [[5.45, 0.73], [6, 0.7]], side),
        ...wingSeams(fin, [[2, 0.78], [4, 0.66], [4, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[14.2, 0.47, 1.98, 1.02], [15, 0.44, 1.92, 1.07], [15.75, 0.38, 1.86, 1.12]], side * 0.97)),
    ...both((side) => gear(7.1, 0.29, side * 0.12, 0.13, [6.75, 1.7, 0])),
    ...both((side) => gear(10.77, 0.42, side * 1.55, 0.24, [10.7, 1.1, side * 1.15])),
  )

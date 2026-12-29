import { assemble, both, gear, propeller, tailWheel } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/a6m2.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [1.4, 0.54, 2.16, 1.08],
  [2.6, 0.55, 2.24, 1.05],
  [4.4, 0.5, 2.27, 1.06],
  [5.6, 0.4, 2.25, 1.1],
  [7, 0.26, 2.1, 1.24],
  [8.6, 0.06, 1.82, 1.52],
  [9.06, 0.01, 1.68, 1.64],
]
const cowling: Section[] = [
  [0.31, 0.42, 2.03, 1.19],
  [0.5, 0.54, 2.15, 1.07],
  [1, 0.58, 2.19, 1.04],
  [1.56, 0.575, 2.2, 1.04],
]
const spinner: Section[] = [
  [0, 0.02, 1.62, 1.58],
  [0.12, 0.14, 1.74, 1.46],
  [0.35, 0.19, 1.79, 1.41],
]
const canopy: Section[] = [
  [2.7, 0.05, 2.25, 2.17],
  [3.15, 0.29, 2.6, 2.05],
  [3.8, 0.32, 2.68, 2.05],
  [4.6, 0.3, 2.62, 2.05],
  [5.7, 0.03, 2.28, 2.2],
]
const wing: Station[] = [
  { y: 1.22, z: 0.4, front: 1.95, back: 4.5, thickness: 0.3 },
  { y: 1.72, z: 4.4, front: 2.27, back: 3.63, thickness: 0.13 },
  { y: 1.86, z: 5.3, front: 2.43, back: 3.46, thickness: 0.09 },
  { y: 1.92, z: 5.75, front: 2.62, back: 3.32, thickness: 0.06 },
  { y: 1.945, z: 6, front: 2.88, back: 3.02, thickness: 0.03 },
]
const tailplane: Station[] = [
  { y: 1.93, z: 0, front: 6.68, back: 8.17, thickness: 0.12 },
  { y: 1.94, z: 1.7, front: 7, back: 7.9, thickness: 0.06 },
  { y: 1.94, z: 2, front: 7.06, back: 7.8, thickness: 0.05 },
  { y: 1.94, z: 2.25, front: 7.32, back: 7.5, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 1.72, z: 0, front: 6.35, back: 8.7, thickness: 0.15 },
  { y: 1.94, z: 0, front: 6.7, back: 8.68, thickness: 0.14 },
  { y: 2.2, z: 0, front: 7.5, back: 8.65, thickness: 0.11 },
  { y: 2.6, z: 0, front: 7.74, back: 8.58, thickness: 0.08 },
  { y: 2.81, z: 0, front: 7.87, back: 8.51, thickness: 0.06 },
  { y: 2.96, z: 0, front: 7.96, back: 8.39, thickness: 0.04 },
  { y: 3.05, z: 0, front: 8.12, back: 8.24, thickness: 0.02 },
]

export const a6m2 = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      // Капот зіркового двигуна з отвором спереду.
      dark: [bodyGeometry({ sections: cowling }), bodyGeometry({ sections: spinner })],
      black: [bodyGeometry({ sections: [[0.3, 0.37, 1.98, 1.24], [0.6, 0.37, 1.98, 1.24]] })],
      seams: [
        ...[1.9, 4.8, 6.2].map((x) => bodySeam({ sections: fuselage }, x)),
        ...[3.15, 3.6, 4.1, 4.6].map((x) => bodySeam({ sections: canopy }, x)),
        ...wingSeams(fin, [[1.2, 0.75], [5, 0.45]]),
      ],
    },
    propeller(0.23, 1.6, 1.45, 3, 'down'),
    tailWheel(7.85, 1, [7.75, 1.45, 0]),
    ...both((side) => ({
      skin: [
        ...[wing, tailplane].map((stations) => wingGeometry(stations, side)),
      ],
      seams: [
        ...wingSeams(wing, [[0.15, 0.71], [2, 0.75]], side),
        ...wingSeams(wing, [[0.5, 0.72], [0.5, 1]], side),
        ...wingSeams(tailplane, [[0.1, 0.65], [2, 0.6]], side),
      ],
    })),
    ...both((side) => gear(2.2, 0.3, side * 1.74, 0.18, [2.2, 1.4, side * 1.68])),
  )

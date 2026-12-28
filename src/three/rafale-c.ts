import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/rafale-c.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.01, 1.89, 1.87, 2],
  [0.5, 0.2, 2.07, 1.74, 2],
  [1.1, 0.38, 2.24, 1.62, 2],
  [1.8, 0.55, 2.39, 1.53, 2],
  [3.2, 0.65, 2.59, 1.43, 2],
  [4.9, 0.7, 2.81, 1.32, 2],
  [7, 0.78, 2.88, 1.15, 2.1],
  [9.5, 0.9, 2.82, 1.12, 2.3],
  [13, 1.05, 2.61, 1.24, 2.6],
  [14.35, 0.97, 2.42, 1.38, 2.8],
]
const intake: Section[] = [
  [4.95, 0.4, 2.13, 1.29, 2.6],
  [6, 0.47, 2.36, 1.18, 2.6],
  [8, 0.47, 2.46, 1.15, 2.6],
  [11, 0.38, 2.38, 1.22, 2.4],
  [13.5, 0.2, 2.15, 1.6, 2],
]
const canopy: Section[] = [
  [2.55, 0.03, 2.52, 2.44],
  [3.1, 0.37, 2.95, 2.4],
  [3.8, 0.48, 3.25, 2.45],
  [4.25, 0.46, 3.26, 2.55],
  [4.8, 0.3, 3.1, 2.65],
  [5.3, 0.03, 2.87, 2.78],
]
const rail: Section[] = [
  [10.75, 0.01, 1.89, 1.87],
  [11.1, 0.1, 1.95, 1.81],
  [13.85, 0.1, 1.95, 1.81],
]
const finPod: Section[] = [
  [13.1, 0.02, 4.84, 4.8],
  [13.4, 0.09, 4.94, 4.7],
  [14.95, 0.09, 4.94, 4.7],
]
const tailPod: Section[] = [
  [12.3, 0.04, 2.62, 2.5],
  [12.8, 0.12, 2.72, 2.46],
  [14.55, 0.12, 2.7, 2.46],
]
const wing: Station[] = [
  { y: 1.94, z: 0.6, front: 5.5, back: 13.7, thickness: 0.3 },
  { y: 1.93, z: 0.9, front: 6.4, back: 13.7, thickness: 0.3 },
  { y: 1.92, z: 1.5, front: 8.726, back: 13.7, thickness: 0.27 },
  { y: 1.875, z: 5.24, front: 11.69, back: 13.7, thickness: 0.07 },
]
const canard: Station[] = [
  { y: 2.5, z: 0.7, front: 5.2, back: 7.1, thickness: 0.11 },
  { y: 2.5, z: 0.98, front: 5.35, back: 7.18, thickness: 0.1 },
  { y: 2.52, z: 2.55, front: 7, back: 7.5, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.6, z: 0, front: 7.6, back: 13.95, thickness: 0.24 },
  { y: 2.86, z: 0, front: 9.1, back: 14.04, thickness: 0.22 },
  { y: 3.3, z: 0, front: 10.7, back: 14.2, thickness: 0.18 },
  { y: 4.72, z: 0, front: 13.05, back: 14.7, thickness: 0.09 },
  { y: 4.9, z: 0, front: 13.35, back: 14.72, thickness: 0.08 },
  { y: 5.3, z: 0, front: 13.75, back: 14.45, thickness: 0.05 },
]

export const rafaleC = () =>
  assemble(
    {
      skin: [
        ...[fuselage, finPod, tailPod].map((sections) => bodyGeometry({ sections })),
        wingGeometry(fin),
      ],
      glass: [bodyGeometry({ sections: canopy })],
      strut: [rod([2.35, 2.42, -0.36], [1.75, 2.95, -0.42], 0.03), rod([1.77, 2.95, -0.42], [1.05, 2.98, -0.42], 0.03)],
      seams: [
        ...[1.8, 7.9, 11.6].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 3.3),
        ...wingSeams(fin, [[1.5, 1], [1.5, 0.82], [2.9, 0.62]]),
      ],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.4, z: side * 0.78 }),
        bodyGeometry({ sections: rail, z: side * 5.34 }),
        ...[wing, canard].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[4.96, 0.32, 2.05, 1.37], [5.6, 0.32, 2.05, 1.37]], shape: 2.6, rake: 0.36, z: side * 0.79 })],
      seams: [
        ...wingSeams(wing, [[2, 0.07], [3, 0.11]], side),
        ...wingSeams(wing, [[1.6, 0.86], [3, 0.63]], side),
        ...wingSeams(wing, [[2.45, 0.78], [2.45, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[14.2, 0.44, 2.42, 1.4], [14.75, 0.39, 2.34, 1.46], [15.3, 0.31, 2.26, 1.52]], side * 0.49)),
    ...both((side) => gear(4.8, 0.25, side * 0.12, 0.14, [4.9, 1.5, 0])),
    ...both((side) => gear(10, 0.38, side * 1.42, 0.24, [9.8, 1.3, side * 0.9])),
  )

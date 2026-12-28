import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/a-10a.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0.45, 0.12, 1.78, 1.45],
  [0.7, 0.34, 2.13, 1.33],
  [1.4, 0.52, 2.5, 1.27],
  [2.7, 0.62, 2.74, 1.24],
  [5, 0.66, 2.84, 1.21],
  [8.6, 0.64, 2.85, 1.21],
  [11.4, 0.46, 2.68, 1.42],
  [13.5, 0.3, 2.56, 1.72],
  [15.6, 0.15, 2.42, 2],
  [15.9, 0.04, 2.25, 2.15],
]
const canopy: Section[] = [
  [2.4, 0.05, 2.7, 2.6],
  [2.9, 0.32, 3.08, 2.5],
  [3.6, 0.46, 3.33, 2.55],
  [4.3, 0.44, 3.37, 2.65],
  [5.2, 0.27, 3.16, 2.7],
  [6, 0.03, 2.87, 2.79],
]
const engine: Section[] = [
  [8.9, 0.69, 3.6, 2.2],
  [9.2, 0.75, 3.66, 2.14],
  [10.2, 0.77, 3.67, 2.13],
  [11.2, 0.63, 3.52, 2.29],
  [12.05, 0.42, 3.31, 2.52],
]
const pod: Section[] = [
  [5.5, 0.05, 1.46, 1.36],
  [6.1, 0.29, 1.69, 1.16],
  [7.5, 0.35, 1.74, 1.1],
  [9.2, 0.29, 1.7, 1.13],
  [9.9, 0.05, 1.5, 1.4],
]
const wing: Station[] = [
  { y: 1.73, z: 0.3, front: 6.1, back: 9.3, thickness: 0.42 },
  { y: 1.73, z: 2.9, front: 6.1, back: 9.3, thickness: 0.42 },
  { y: 2.43, z: 8.4, front: 6.75, back: 8.93, thickness: 0.24 },
  { y: 2.46, z: 8.62, front: 6.9, back: 8.8, thickness: 0.18 },
  { y: 2.47, z: 8.765, front: 7.25, back: 8.62, thickness: 0.08 },
]
const tailplane: Station[] = [
  { y: 2.34, z: 0.1, front: 13.98, back: 16.1, thickness: 0.2 },
  { y: 2.34, z: 2.8, front: 14.2, back: 16.1, thickness: 0.16 },
]
const pylon: Station[] = [
  { y: 2.45, z: 0.3, front: 9.5, back: 11.6, thickness: 0.24 },
  { y: 2.7, z: 0.9, front: 9.5, back: 11.5, thickness: 0.24 },
]
const fin: Station[] = [
  { y: 1.8, z: 2.79, front: 14.42, back: 15.9, thickness: 0.1 },
  { y: 2, z: 2.79, front: 14.2, back: 16.2, thickness: 0.16 },
  { y: 4.2, z: 2.79, front: 14.73, back: 16.26, thickness: 0.12 },
  { y: 4.4, z: 2.79, front: 14.85, back: 16.12, thickness: 0.09 },
  { y: 4.47, z: 2.79, front: 15, back: 16, thickness: 0.05 },
]

export const a10A = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage })],
      glass: [bodyGeometry({ sections: canopy })],
      dark: [rod([0, 1.6, 0], [1.1, 1.6, 0], 0.09)],
      seams: [
        ...[1.5, 6.9, 10.2, 12.8].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 3.2),
      ],
    },
    // Носове колесо справді зміщене вбік від осі.
    gear(3.8, 0.32, 0.33, 0.22, [3.9, 1.4, 0.15]),
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: engine, z: side * 1.35 }),
        bodyGeometry({ sections: pod, z: side * 2.65 }),
        ...[wing, tailplane, pylon, fin].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[8.89, 0.6, 3.51, 2.29], [9.6, 0.6, 3.51, 2.29]], z: side * 1.35 })],
      seams: [
        bodySeam({ sections: engine, z: side * 1.35 }, 10.4),
        ...wingSeams(wing, [[0.2, 0.76], [1, 0.76], [2, 0.74]], side),
        ...wingSeams(wing, [[1, 0], [1, 1]], side),
        ...wingSeams(wing, [[1.5, 0.75], [1.5, 1]], side),
        ...wingSeams(tailplane, [[0.2, 0.7], [1, 0.7]], side),
        ...wingSeams(fin, [[1, 0.7], [3, 0.62]], side),
      ],
    })),
    ...both((side) => nozzle([[11.9, 0.38, 3.28, 2.54], [12.2, 0.34, 3.23, 2.61], [12.5, 0.25, 3.15, 2.7]], side * 1.35)),
    ...both((side) => gear(8.4, 0.46, side * 2.65, 0.34, [8.2, 1.4, side * 2.6])),
  )

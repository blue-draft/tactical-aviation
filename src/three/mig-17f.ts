import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/mig-17f.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.4, 1.96, 1.14],
  [1.4, 0.62, 2.21, 0.89],
  [2.8, 0.72, 2.3, 0.84],
  [5.2, 0.72, 2.33, 0.85],
  [7.4, 0.63, 2.2, 0.95],
  [9.35, 0.4, 1.95, 1.28],
]
const canopy: Section[] = [
  [2.1, 0.03, 2.28, 2.2],
  [2.5, 0.27, 2.63, 2.17],
  [3, 0.36, 2.79, 2.2],
  [3.6, 0.3, 2.72, 2.2],
  [4.4, 0.03, 2.36, 2.28],
]
const wing: Station[] = [
  { y: 1.46, z: 0.4, front: 2.4, back: 5.88, thickness: 0.32 },
  { y: 1.46, z: 0.6, front: 2.6, back: 5.92, thickness: 0.31 },
  { y: 1.42, z: 1.6, front: 3.65, back: 6.1, thickness: 0.26 },
  { y: 1.39, z: 2.8, front: 4.9, back: 6.97, thickness: 0.2 },
  { y: 1.33, z: 4.55, front: 6.84, back: 8.25, thickness: 0.1 },
  { y: 1.325, z: 4.7, front: 7.07, back: 8.22, thickness: 0.06 },
  { y: 1.32, z: 4.814, front: 7.4, back: 8.1, thickness: 0.03 },
]
const tailplane: Station[] = [
  { y: 3.15, z: 0, front: 8.65, back: 9.96, thickness: 0.13 },
  { y: 3.215, z: 1.42, front: 10.12, back: 11.23, thickness: 0.06 },
  { y: 3.22, z: 1.5, front: 10.2, back: 11.264, thickness: 0.05 },
  { y: 3.22, z: 1.58, front: 10.5, back: 11.1, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.05, z: 0, front: 6.2, back: 9.37, thickness: 0.2 },
  { y: 2.2, z: 0, front: 6.7, back: 9.44, thickness: 0.19 },
  { y: 2.36, z: 0, front: 7.6, back: 9.51, thickness: 0.18 },
  { y: 3.2, z: 0, front: 8.48, back: 9.9, thickness: 0.12 },
  { y: 3.8, z: 0, front: 9.1, back: 10.1, thickness: 0.04 },
]
const ventral: Station[] = [
  { y: 1.25, z: 0, front: 7.45, back: 9.34, thickness: 0.08 },
  { y: 1.1, z: 0, front: 7.6, back: 9.22, thickness: 0.08 },
  { y: 0.72, z: 0, front: 8, back: 8.9, thickness: 0.04 },
]

export const mig17F = () =>
  assemble(
    {
      skin: [
        bodyGeometry({ sections: fuselage }),
        // Перегородка в повітрозабірнику.
        bodyGeometry({ sections: [[-0.02, 0.04, 1.9, 1.2], [0.4, 0.04, 1.9, 1.2]], shape: 6 }),
        wingGeometry(fin), wingGeometry(ventral),
      ],
      glass: [bodyGeometry({ sections: canopy })],
      black: [bodyGeometry({ sections: [[-0.01, 0.33, 1.89, 1.21], [0.5, 0.33, 1.89, 1.21]] })],
      seams: [
        ...[1.4, 5, 7].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 2.75),
        ...wingSeams(fin, [[1.2, 0.82], [3.95, 0.7]]),
      ],
    },
    nozzle([[9.1, 0.38, 1.94, 1.3], [9.5, 0.35, 1.9, 1.33], [9.8, 0.3, 1.86, 1.37]]),
    gear(1.8, 0.24, 0, 0.16, [1.8, 1, 0.11]),
    ...both((side) => ({
      skin: [
        ...[wing, tailplane].map((stations) => wingGeometry(stations, side)),
        // Гребені на крилі.
        ...([[1.8, 4, 6.25], [2.8, 5.02, 6.97], [3.8, 6.1, 7.7]] as const).map(([z, front, back]) =>
          wingGeometry(
            [
              { y: 1.35, z, front, back, thickness: 0.025 },
              { y: 1.6, z, front: front + 0.12, back, thickness: 0.02 },
            ],
            side,
          ),
        ),
      ],
      seams: [
        ...wingSeams(wing, [[1.1, 0.8], [2, 0.8], [4, 0.72]], side),
        ...wingSeams(wing, [[3, 0.78], [3, 1]], side),
        ...wingSeams(tailplane, [[0.05, 0.72], [1, 0.62]], side),
      ],
    })),
    ...both((side) => gear(5.2, 0.33, side * 1.9, 0.2, [5.1, 1.45, side * 1.6])),
  )

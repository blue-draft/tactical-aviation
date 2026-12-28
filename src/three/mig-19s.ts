import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/mig-19s.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.42, 2.02, 1.24, 2],
  [1.6, 0.64, 2.28, 0.98, 2],
  [2.8, 0.72, 2.37, 0.92, 2],
  [5, 0.77, 2.46, 0.92, 2],
  [7.4, 0.8, 2.42, 0.95, 2.1],
  [9, 0.8, 2.31, 1.06, 2.4],
  [11.2, 0.7, 2.1, 1.27, 2.9],
]
const canopy: Section[] = [
  [2.2, 0.03, 2.33, 2.25],
  [2.6, 0.28, 2.67, 2.2],
  [3.1, 0.38, 2.83, 2.25],
  [3.7, 0.33, 2.77, 2.3],
  [4.6, 0.03, 2.47, 2.39],
]
const wing: Station[] = [
  { y: 1.64, z: 0.5, front: 2.61, back: 7.17, thickness: 0.32 },
  { y: 1.63, z: 0.7, front: 2.9, back: 7.2, thickness: 0.31 },
  { y: 1.55, z: 2.1, front: 4.9, back: 7.4, thickness: 0.22 },
  { y: 1.4, z: 4.3, front: 8.06, back: 9.7, thickness: 0.09 },
  { y: 1.39, z: 4.42, front: 8.25, back: 9.64, thickness: 0.06 },
  { y: 1.385, z: 4.5, front: 8.55, back: 9.6, thickness: 0.03 },
]
const tailplane: Station[] = [
  { y: 1.78, z: 0.5, front: 8.73, back: 11.33, thickness: 0.14 },
  { y: 1.76, z: 2.3, front: 11.19, back: 12.54, thickness: 0.06 },
  { y: 1.76, z: 2.45, front: 11.4, back: 12.3, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.2, z: 0, front: 6.9, back: 11.26, thickness: 0.2 },
  { y: 2.35, z: 0, front: 7.65, back: 11.32, thickness: 0.19 },
  { y: 2.52, z: 0, front: 8.8, back: 11.4, thickness: 0.18 },
  { y: 3.4, z: 0, front: 10.09, back: 12, thickness: 0.1 },
  { y: 3.88, z: 0, front: 10.8, back: 12.1, thickness: 0.04 },
]
const ventral: Station[] = [
  { y: 1.25, z: 0, front: 8.55, back: 11.24, thickness: 0.08 },
  { y: 1.1, z: 0, front: 8.8, back: 11.1, thickness: 0.08 },
  { y: 0.74, z: 0, front: 9.6, back: 10.8, thickness: 0.04 },
]

export const mig19S = () =>
  assemble(
    {
      skin: [
        bodyGeometry({ sections: fuselage }),
        // Перегородка в повітрозабірнику.
        bodyGeometry({ sections: [[-0.02, 0.04, 1.96, 1.3], [0.4, 0.04, 1.96, 1.3]], shape: 6 }),
        wingGeometry(fin), wingGeometry(ventral),
      ],
      glass: [bodyGeometry({ sections: canopy })],
      black: [bodyGeometry({ sections: [[-0.01, 0.35, 1.95, 1.31], [0.5, 0.35, 1.95, 1.31]] })],
      strut: [rod([-0.9, 1.22, 0], [0.1, 1.24, 0], 0.018)],
      seams: [
        ...[1.6, 4.9, 7.4, 9.6].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 2.9),
        ...wingSeams(fin, [[1.2, 0.82], [3.95, 0.7]]),
      ],
    },
    ...both((side) => nozzle([[11, 0.3, 2.01, 1.36], [11.5, 0.28, 1.99, 1.39], [11.9, 0.23, 1.94, 1.45]], side * 0.36)),
    gear(2.6, 0.27, 0, 0.18, [2.6, 1.1, 0.12]),
    ...both((side) => ({
      skin: [
        ...[wing, tailplane].map((stations) => wingGeometry(stations, side)),
        // Гребінь на крилі.
        ...([[2.49, 5.45, 7.8]] as const).map(([z, front, back]) =>
          wingGeometry(
            [
              { y: 1.5, z, front, back, thickness: 0.025 },
              { y: 1.92, z, front: front + 0.12, back, thickness: 0.02 },
            ],
            side,
          ),
        ),
      ],
      seams: [
        ...wingSeams(wing, [[1.1, 0.83], [2, 0.8], [3, 0.68]], side),
        ...wingSeams(wing, [[2, 0.8], [2, 1]], side),
        ...wingSeams(tailplane, [[0.05, 0.72], [1, 0.62]], side),
      ],
    })),
    ...both((side) => gear(6.6, 0.38, side * 2.06, 0.23, [6.5, 1.55, side * 1.75])),
  )

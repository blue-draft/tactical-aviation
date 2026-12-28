import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/mig-15bis.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.4, 1.94, 1.12],
  [1.4, 0.62, 2.19, 0.87],
  [2.8, 0.72, 2.29, 0.82],
  [4.7, 0.72, 2.33, 0.82],
  [6.4, 0.6, 2.2, 0.98],
  [8.1, 0.3, 1.94, 1.39],
]
const canopy: Section[] = [
  [2, 0.03, 2.26, 2.18],
  [2.4, 0.27, 2.61, 2.15],
  [2.9, 0.36, 2.77, 2.2],
  [3.5, 0.3, 2.7, 2.2],
  [4.3, 0.03, 2.35, 2.27],
]
const wing: Station[] = [
  { y: 1.46, z: 0.4, front: 2.77, back: 5.66, thickness: 0.32 },
  { y: 1.46, z: 0.6, front: 2.9, back: 5.74, thickness: 0.31 },
  { y: 1.385, z: 4.8, front: 6.02, back: 7.45, thickness: 0.11 },
  { y: 1.38, z: 4.96, front: 6.2, back: 7.42, thickness: 0.07 },
  { y: 1.38, z: 5.0425, front: 6.5, back: 7.25, thickness: 0.03 },
]
const tailplane: Station[] = [
  { y: 3.05, z: 0, front: 7.65, back: 8.91, thickness: 0.13 },
  { y: 3.115, z: 1.42, front: 9.02, back: 10.06, thickness: 0.06 },
  { y: 3.12, z: 1.5, front: 9.1, back: 10.102, thickness: 0.05 },
  { y: 3.12, z: 1.58, front: 9.4, back: 9.95, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.05, z: 0, front: 5.2, back: 8.29, thickness: 0.2 },
  { y: 2.2, z: 0, front: 5.7, back: 8.38, thickness: 0.19 },
  { y: 2.36, z: 0, front: 6.6, back: 8.47, thickness: 0.18 },
  { y: 3.1, z: 0, front: 7.43, back: 8.9, thickness: 0.13 },
  { y: 3.7, z: 0, front: 8.1, back: 9.1, thickness: 0.04 },
]

export const mig15bis = () =>
  assemble(
    {
      skin: [
        bodyGeometry({ sections: fuselage }),
        // Перегородка в повітрозабірнику.
        bodyGeometry({ sections: [[-0.02, 0.04, 1.88, 1.19], [0.4, 0.04, 1.88, 1.19]], shape: 6 }),
        wingGeometry(fin),
      ],
      glass: [bodyGeometry({ sections: canopy })],
      black: [bodyGeometry({ sections: [[-0.01, 0.33, 1.87, 1.2], [0.5, 0.33, 1.87, 1.2]] })],
      seams: [
        ...[1.4, 4.6, 6.4].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 2.65),
        ...wingSeams(fin, [[1.2, 0.82], [3.95, 0.66]]),
      ],
    },
    nozzle([[7.9, 0.28, 1.93, 1.4], [8.1, 0.27, 1.91, 1.42], [8.25, 0.25, 1.89, 1.43]]),
    gear(1.7, 0.24, 0, 0.16, [1.7, 1, 0.11]),
    ...both((side) => ({
      skin: [
        ...[wing, tailplane].map((stations) => wingGeometry(stations, side)),
        // Гребені на крилі.
        ...([[2.4, 4.3, 6.35], [3.8, 5.3, 6.98]] as const).map(([z, front, back]) =>
          wingGeometry(
            [
              { y: 1.4, z, front, back, thickness: 0.025 },
              { y: 1.62, z, front: front + 0.12, back, thickness: 0.02 },
            ],
            side,
          ),
        ),
      ],
      seams: [
        ...wingSeams(wing, [[1.1, 0.78], [2, 0.72]], side),
        ...wingSeams(wing, [[1.5, 0.75], [1.5, 1]], side),
        ...wingSeams(tailplane, [[0.05, 0.72], [1, 0.62]], side),
      ],
    })),
    ...both((side) => gear(5.1, 0.33, side * 1.9, 0.2, [5, 1.45, side * 1.6])),
  )

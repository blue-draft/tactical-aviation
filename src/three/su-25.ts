import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/su-25.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [1.4, 0.2, 2.42, 2.12, 2.4],
  [2.3, 0.42, 2.65, 1.72, 2.6],
  [3.2, 0.56, 2.86, 1.45, 3],
  [4.2, 0.63, 2.98, 1.36, 3.4],
  [5, 0.66, 3.26, 1.3, 3.4],
  [6.2, 0.66, 3.14, 1.29, 3.4],
  [7.6, 0.66, 2.98, 1.3, 3.4],
  [9, 0.66, 2.92, 1.3, 3.4],
  [12, 0.5, 2.8, 1.55, 3],
  [13.5, 0.35, 2.72, 1.86, 2.6],
  [14.9, 0.22, 2.62, 2.15, 2.2],
  [15.53, 0.08, 2.45, 2.3, 2],
]
const engine: Section[] = [
  [6, 0.37, 2.6, 1.38],
  [7.5, 0.42, 2.68, 1.2],
  [9.5, 0.42, 2.55, 1.04],
  [11.4, 0.36, 2.36, 1.08],
  [12.4, 0.31, 2.13, 1.24],
]
const canopy: Section[] = [
  [3.2, 0.03, 2.88, 2.8],
  [3.7, 0.31, 3.14, 2.7],
  [4.2, 0.42, 3.35, 2.7],
  [4.7, 0.42, 3.41, 2.8],
  [5.1, 0.36, 3.27, 2.9],
]
const pod: Section[] = [
  [9.05, 0.01, 2.38, 2.36],
  [9.2, 0.1, 2.47, 2.27],
  [9.5, 0.13, 2.5, 2.24],
  [10.95, 0.13, 2.5, 2.24],
]
const wing: Station[] = [
  { y: 2.68, z: 0.4, front: 7.05, back: 10.553, thickness: 0.42 },
  { y: 2.37, z: 7.06, front: 9.513, back: 10.553, thickness: 0.14 },
]
const tailplane: Station[] = [
  { y: 2.55, z: 0.2, front: 12.7, back: 15.05, thickness: 0.2 },
  { y: 2.65, z: 2.3, front: 13.85, back: 14.75, thickness: 0.07 },
]
const fin: Station[] = [
  { y: 2.65, z: 0, front: 11.6, back: 14.81, thickness: 0.26 },
  { y: 2.88, z: 0, front: 12.4, back: 14.79, thickness: 0.22 },
  { y: 4.74, z: 0, front: 13.95, back: 14.64, thickness: 0.08 },
  { y: 4.8, z: 0, front: 14.1, back: 14.62, thickness: 0.06 },
]

export const su25 = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      strut: [rod([0, 2.82, 0.3], [2, 2.55, 0.3], 0.02), rod([0.35, 2.6, -0.3], [1.9, 2.42, -0.3], 0.02)],
      seams: [
        ...[2, 3.2, 13.3].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 3.95),
        ...wingSeams(fin, [[1.1, 1], [1.1, 0.72], [2, 0.55]]),
      ],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: engine, shape: 2.3, rake: 0.2, z: side * 1.05 }),
        bodyGeometry({ sections: pod, z: side * 7.05 }),
        ...[wing, tailplane].map((stations) => wingGeometry(stations, side)),
        // Пілони під крилом.
        ...[2.2, 3.1, 3.95, 4.8, 5.6].map((z) => {
          const [y, front] = [2.62 - z * 0.045, 6.75 + z * 0.35]
          return wingGeometry(
            [
              { y, z, front, back: front + 1.2, thickness: 0.1 },
              { y: y - 0.38, z, front, back: front + 1.2, thickness: 0.1 },
            ],
            side,
          )
        }),
      ],
      black: [
        bodyGeometry({ sections: [[5.99, 0.29, 2.5, 1.48], [6.6, 0.29, 2.5, 1.48]], shape: 2.3, rake: 0.17, z: side * 1.05 }),
      ],
      seams: [
        ...wingSeams(wing, [[0.18, 0.72], [0.96, 0.52]], side),
        ...wingSeams(wing, [[0.18, 0.12], [0.96, 0.18]], side),
        ...wingSeams(tailplane, [[0.1, 0.7], [1, 0.62]], side),
      ],
    })),
    ...both((side) => nozzle([[12.25, 0.3, 2.14, 1.25], [12.7, 0.26, 2.05, 1.32]], side * 1.05)),
    gear(4.9, 0.33, 0, 0.22, [5.1, 1.4, 0.15]),
    ...both((side) => gear(8.6, 0.42, side * 1.25, 0.3, [8.4, 1.3, side * 0.95])),
  )

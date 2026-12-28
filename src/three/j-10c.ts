import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/j-10c.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 2.32, 2.28],
  [1.6, 0.36, 2.64, 2.06],
  [3.4, 0.62, 2.91, 1.9],
  [5.6, 0.78, 3.28, 1.68],
  [6.8, 0.82, 3.44, 1.6],
  [9, 0.86, 3.41, 1.56],
  [13, 0.82, 3.15, 1.56],
  [15.6, 0.64, 2.96, 1.76],
]
const intake: Section[] = [
  [5.4, 0.76, 1.98, 1.18, 3],
  [7.5, 0.8, 2.1, 1.15, 3],
  [10, 0.72, 2.1, 1.36, 2.8],
  [11.8, 0.45, 2, 1.62, 2.5],
]
const canopy: Section[] = [
  [3.7, 0.03, 2.94, 2.86],
  [4.3, 0.33, 3.37, 2.85],
  [5.1, 0.45, 3.64, 2.9],
  [5.8, 0.43, 3.67, 3.05],
  [6.5, 0.26, 3.58, 3.2],
  [7.2, 0.03, 3.42, 3.34],
]
const wing: Station[] = [
  { y: 2.27, z: 0.5, front: 6.78, back: 14.95, thickness: 0.3 },
  { y: 2.26, z: 0.8, front: 7.2, back: 14.9, thickness: 0.29 },
  { y: 2.18, z: 4.6, front: 12.48, back: 14.3, thickness: 0.06 },
  { y: 2.17, z: 4.9, front: 12.9, back: 14, thickness: 0.03 },
]
const canard: Station[] = [
  { y: 2.75, z: 0.6, front: 5.15, back: 7.65, thickness: 0.13 },
  { y: 2.78, z: 0.8, front: 5.36, back: 7.7, thickness: 0.12 },
  { y: 3, z: 2.4, front: 7.03, back: 8.3, thickness: 0.05 },
  { y: 3.03, z: 2.66, front: 7.3, back: 8, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 3, z: 0, front: 9.6, back: 15.49, thickness: 0.22 },
  { y: 3.18, z: 0, front: 10.5, back: 15.56, thickness: 0.21 },
  { y: 3.42, z: 0, front: 12, back: 15.63, thickness: 0.19 },
  { y: 5.4, z: 0, front: 14.26, back: 16.3, thickness: 0.07 },
  { y: 5.7, z: 0, front: 14.6, back: 16, thickness: 0.04 },
]
const ventral: Station[] = [
  { y: 1.9, z: 0.62, front: 13, back: 15.75, thickness: 0.06 },
  { y: 1.7, z: 0.75, front: 13.26, back: 15.62, thickness: 0.06 },
  { y: 1.05, z: 1.16, front: 14, back: 15.2, thickness: 0.03 },
]

export const j10C = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), bodyGeometry({ sections: intake, rake: 0.5 }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      black: [bodyGeometry({ sections: [[5.41, 0.64, 1.88, 1.29], [6.1, 0.64, 1.88, 1.29]], shape: 3, rake: 0.44 })],
      seams: [
        ...[2.8, 8.6, 11.4, 13.8].map((x) => bodySeam({ sections: fuselage }, x)),
        ...wingSeams(fin, [[1.2, 0.84], [2.95, 0.66]]),
      ],
    },
    nozzle([[15.5, 0.56, 2.87, 1.83], [16.2, 0.54, 2.84, 1.87], [16.9, 0.46, 2.76, 1.96]]),
    ...both((side) => ({
      skin: [wing, canard, ventral].map((stations) => wingGeometry(stations, side)),
      seams: [
        ...wingSeams(wing, [[1.05, 0.06], [2, 0.15]], side),
        ...wingSeams(wing, [[1.05, 0.88], [2, 0.6]], side),
        ...wingSeams(wing, [[1.5, 0.8], [1.5, 1]], side),
      ],
    })),
    ...both((side) => gear(6.6, 0.32, side * 0.11, 0.15, [6.7, 1.3, 0])),
    ...both((side) => gear(11, 0.42, side * 1.34, 0.27, [10.8, 1.65, side * 0.7])),
  )

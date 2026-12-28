import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/typhoon.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.01, 1.99, 1.97, 2],
  [0.4, 0.18, 2.14, 1.86, 2],
  [1, 0.35, 2.32, 1.76, 2],
  [2.2, 0.54, 2.53, 1.66, 2],
  [4, 0.64, 2.79, 1.56, 2],
  [5.9, 0.68, 3, 1.45, 2],
  [7.6, 0.8, 3.02, 1.32, 2],
  [10.4, 1, 2.86, 1.25, 2.2],
  [14.2, 1, 2.48, 1.38, 3],
]
const intake: Section[] = [
  [4.3, 1.05, 1.86, 0.95, 3.5],
  [6.5, 1.1, 2.08, 0.91, 3.5],
  [9, 1.12, 2.15, 1, 3.5],
  [12.4, 1.02, 2.05, 1.24, 3],
]
const canopy: Section[] = [
  [2.65, 0.03, 2.6, 2.52],
  [3.3, 0.37, 3.08, 2.5],
  [4, 0.49, 3.34, 2.55],
  [4.6, 0.48, 3.37, 2.65],
  [5.3, 0.3, 3.21, 2.8],
  [6, 0.03, 3.01, 2.92],
]
const scoop: Section[] = [
  [10.35, 0.09, 2.96, 2.7],
  [10.7, 0.18, 3.05, 2.6],
  [11.3, 0.18, 3.06, 2.6],
  [12.4, 0.06, 2.96, 2.6],
]
const rail: Section[] = [
  [11.3, 0.03, 1.72, 1.66],
  [11.5, 0.085, 1.78, 1.6],
  [13.75, 0.085, 1.78, 1.6],
]
const wing: Station[] = [
  { y: 1.66, z: 0.5, front: 6.02, back: 13.63, thickness: 0.3 },
  { y: 1.66, z: 0.95, front: 6.6, back: 13.61, thickness: 0.3 },
  { y: 1.67, z: 5.35, front: 12.31, back: 13.45, thickness: 0.06 },
]
const canard: Station[] = [
  { y: 2.12, z: 0.4, front: 2.27, back: 3.98, thickness: 0.1 },
  { y: 1.83, z: 2.05, front: 3.6, back: 4.1, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.4, z: 0, front: 10.3, back: 14.13, thickness: 0.24 },
  { y: 2.8, z: 0, front: 10.9, back: 14.4, thickness: 0.22 },
  { y: 3.05, z: 0, front: 11.3, back: 14.57, thickness: 0.2 },
  { y: 5.1, z: 0, front: 14.3, back: 15.96, thickness: 0.07 },
  { y: 5.28, z: 0, front: 14.55, back: 15.8, thickness: 0.05 },
]

export const typhoon = () =>
  assemble(
    {
      skin: [
        bodyGeometry({ sections: fuselage }),
        bodyGeometry({ sections: intake, rake: 0.2 }),
        bodyGeometry({ sections: scoop }),
        wingGeometry(fin),
      ],
      glass: [bodyGeometry({ sections: canopy })],
      black: [bodyGeometry({ sections: [[4.29, 0.93, 1.77, 1.04], [4.8, 0.93, 1.77, 1.04]], shape: 3.5, rake: 0.18 })],
      seams: [
        ...[1.5, 2.5, 7.6].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 3.5),
        ...wingSeams(fin, [[1, 0.88], [2.65, 0.62], [2.65, 1]]),
      ],
    },
    gear(4.9, 0.28, 0, 0.22, [4.9, 1.2, 0.15]),
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: rail, z: side * 5.39 }),
        ...[wing, canard].map((stations) => wingGeometry(stations, side)),
      ],
      seams: [
        ...wingSeams(wing, [[1, 0.06], [2, 0.25]], side),
        ...wingSeams(wing, [[1, 0.88], [2, 0.3]], side),
        ...wingSeams(wing, [[1.5, 0.8], [1.5, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[13.8, 0.48, 2.42, 1.36], [14.5, 0.44, 2.34, 1.42], [15.2, 0.37, 2.24, 1.5]], side * 0.54)),
    ...both((side) => gear(9.6, 0.4, side * 1.75, 0.24, [9.3, 1.3, side * 1.05])),
  )

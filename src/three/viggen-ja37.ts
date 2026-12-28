import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/viggen-ja37.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 2.04, 2],
  [1.4, 0.36, 2.36, 1.75],
  [3, 0.62, 2.66, 1.55],
  [5, 0.74, 3.1, 1.38],
  [6, 0.79, 3.32, 1.38],
  [8, 0.9, 3.38, 1.38],
  [10, 0.92, 3.34, 1.39],
  [12, 0.9, 3.2, 1.43],
  [15.2, 0.66, 2.9, 1.66],
]
const intake: Section[] = [
  [4.9, 0.36, 2.8, 1.54, 3.5],
  [6, 0.42, 2.86, 1.5, 3.5],
  [9, 0.34, 2.7, 1.6, 3],
  [11, 0.14, 2.4, 1.85, 2],
]
const canopy: Section[] = [
  [3, 0.03, 2.68, 2.6],
  [3.6, 0.32, 3.09, 2.6],
  [4.4, 0.46, 3.4, 2.65],
  [5.1, 0.42, 3.48, 2.8],
  [5.7, 0.24, 3.42, 3.05],
  [6.2, 0.03, 3.34, 3.26],
]
const wing: Station[] = [
  { y: 1.87, z: 0.6, front: 6.33, back: 15.05, thickness: 0.34 },
  { y: 1.86, z: 1.1, front: 7.4, back: 14.99, thickness: 0.32 },
  { y: 1.81, z: 2.5, front: 10.4, back: 14.85, thickness: 0.2 },
  { y: 1.7, z: 5.1, front: 13.4, back: 14.59, thickness: 0.05 },
  { y: 1.685, z: 5.3, front: 13.7, back: 14.4, thickness: 0.03 },
]
const canard: Station[] = [
  { y: 2.79, z: 0.7, front: 4.8, back: 8.44, thickness: 0.17 },
  { y: 2.81, z: 1.1, front: 5.4, back: 8.62, thickness: 0.15 },
  { y: 2.89, z: 2.5, front: 7.56, back: 8.9, thickness: 0.06 },
  { y: 2.905, z: 2.72, front: 7.9, back: 8.7, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 3, z: 0, front: 9.6, back: 15.2, thickness: 0.24 },
  { y: 3.22, z: 0, front: 10.1, back: 15.24, thickness: 0.22 },
  { y: 3.5, z: 0, front: 11.4, back: 15.29, thickness: 0.2 },
  { y: 5.2, z: 0, front: 12.96, back: 15.6, thickness: 0.09 },
  { y: 5.9, z: 0, front: 13.6, back: 15, thickness: 0.04 },
]
const ventral: Station[] = [
  { y: 1.65, z: 0, front: 11.8, back: 14.25, thickness: 0.08 },
  { y: 1.5, z: 0, front: 12, back: 14.15, thickness: 0.08 },
  { y: 1.12, z: 0, front: 12.6, back: 13.8, thickness: 0.05 },
]

export const viggenJA37 = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin), wingGeometry(ventral)],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[2, 7.4, 10, 12.6].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 4),
        ...wingSeams(fin, [[1.2, 0.86], [2.95, 0.85]]),
      ],
    },
    nozzle([[15, 0.6, 2.84, 1.74], [15.7, 0.57, 2.81, 1.78], [16.4, 0.49, 2.75, 1.85]]),
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.05, z: side * 0.84 }),
        ...[wing, canard].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[4.89, 0.28, 2.71, 1.63], [5.5, 0.28, 2.71, 1.63]], shape: 3.5, rake: 0.05, z: side * 0.85 })],
      seams: [
        ...wingSeams(wing, [[1.1, 0.87], [3, 0.55]], side),
        ...wingSeams(wing, [[2.1, 0.8], [2.1, 1]], side),
        ...wingSeams(canard, [[1, 0.82], [2.9, 0.42]], side),
      ],
    })),
    ...both((side) => gear(4.8, 0.28, side * 0.115, 0.15, [4.9, 1.5, 0])),
    ...[9.7, 10.7].flatMap((x) => both((side) => gear(x, 0.33, side * 2.34, 0.22, [10.2, 1.8, side * 2.25]))),
  )

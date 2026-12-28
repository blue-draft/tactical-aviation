import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/su-34.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 2.38, 2.34, 1.6],
  [1.3, 0.5, 2.63, 2.13, 1.6],
  [2.7, 0.82, 2.85, 1.93, 1.7],
  [4.4, 1.04, 3.2, 1.78, 1.8],
  [5.8, 1.08, 3.59, 1.69, 1.9],
  [7.2, 1.06, 3.86, 1.68, 2],
  [9.6, 0.95, 3.74, 1.78, 2],
  [12, 0.72, 3.42, 1.9, 2],
  [16, 0.62, 3.06, 2.1, 2],
  [20, 0.52, 2.85, 2.31, 2],
  [22.8, 0.34, 2.75, 2.43, 2],
  [23.34, 0.08, 2.64, 2.55, 2],
]
const intake: Section[] = [
  [9.7, 0.6, 2.62, 1.13, 8],
  [12.2, 0.6, 2.7, 1.06, 7],
  [15, 0.6, 2.66, 1.1, 5],
  [17.5, 0.58, 2.56, 1.2, 3],
  [19.5, 0.56, 2.46, 1.29, 2],
]
const canopy: Section[] = [
  [4.3, 0.08, 3.2, 3.1],
  [4.7, 0.52, 3.48, 2.95],
  [5.4, 0.76, 3.78, 3],
  [6.2, 0.76, 3.92, 3.15],
  [7, 0.56, 3.94, 3.4],
  [7.5, 0.25, 3.87, 3.6],
]
const rail: Section[] = [
  [15.2, 0.02, 2.79, 2.75],
  [15.4, 0.073, 2.86, 2.68],
  [18.1, 0.073, 2.86, 2.68],
]
const shelf: Station[] = [
  { y: 2.78, z: 0.5, front: 6.8, back: 20, thickness: 0.46 },
  { y: 2.78, z: 0.9, front: 7.4, back: 20, thickness: 0.46 },
  { y: 2.78, z: 1.4, front: 9.6, back: 20, thickness: 0.44 },
  { y: 2.78, z: 1.95, front: 10.6, back: 20, thickness: 0.4 },
  { y: 2.77, z: 2.3, front: 13, back: 19.9, thickness: 0.2 },
]
const wing: Station[] = [
  { y: 2.77, z: 1.5, front: 10.24, back: 17.2, thickness: 0.34 },
  { y: 2.77, z: 1.9, front: 10.6, back: 17.2, thickness: 0.33 },
  { y: 2.77, z: 7.22, front: 15.42, back: 17.6, thickness: 0.08 },
]
const canard: Station[] = [
  { y: 2.78, z: 0.7, front: 6.75, back: 9.17, thickness: 0.12 },
  { y: 2.79, z: 0.95, front: 6.95, back: 9.2, thickness: 0.11 },
  { y: 2.89, z: 3.2, front: 8.6, back: 9.4, thickness: 0.04 },
]
const tailplane: Station[] = [
  { y: 2.18, z: 1.8, front: 16.7, back: 20.35, thickness: 0.16 },
  { y: 2.13, z: 4.75, front: 20.44, back: 22, thickness: 0.06 },
  { y: 2.13, z: 4.95, front: 20.7, back: 21.8, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.7, z: 2.28, front: 14.9, back: 20, thickness: 0.22 },
  { y: 3.1, z: 2.3, front: 15.5, back: 20.1, thickness: 0.2 },
  { y: 3.3, z: 2.3, front: 16.6, back: 20.15, thickness: 0.18 },
  { y: 5.92, z: 2.39, front: 19, back: 20.8, thickness: 0.06 },
  { y: 6.09, z: 2.4, front: 19.5, back: 20.7, thickness: 0.04 },
]

export const su34 = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage })],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[2.7, 4.2, 8.6, 21.4].map((x) => bodySeam({ sections: fuselage }, x)),
        ...[5.45, 6.5].map((x) => bodySeam({ sections: canopy }, x)),
      ],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.9, z: side * 1.48 }),
        bodyGeometry({ sections: rail, z: side * 7.277 }),
        ...[shelf, wing, canard, tailplane, fin].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[9.71, 0.5, 2.52, 1.23], [11.4, 0.5, 2.52, 1.23]], shape: 8, rake: 0.82, z: side * 1.48 })],
      seams: [
        ...wingSeams(wing, [[1, 0.09], [2, 0.17]], side),
        ...wingSeams(wing, [[1, 0.78], [2, 0.64]], side),
        ...wingSeams(wing, [[1.5, 0.73], [1.5, 1]], side),
        ...wingSeams(fin, [[2, 0.77], [2.65, 0.57], [2.65, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[19.4, 0.56, 2.44, 1.3], [20.3, 0.52, 2.37, 1.4], [21.2, 0.42, 2.29, 1.51]], side * 1.4)),
    ...both((side) => gear(6.6, 0.36, side * 0.19, 0.22, [6.7, 1.9, 0])),
    ...[13.4, 14.6].flatMap((x) => both((side) => gear(x, 0.48, side * 1.75, 0.38, [14, 1.6, side * 1.7]))),
  )

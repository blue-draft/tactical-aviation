import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/mirage-2000c.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0.65, 0.01, 1.83, 1.81],
  [1, 0.16, 1.93, 1.71],
  [1.46, 0.305, 2.05, 1.64],
  [2.4, 0.5, 2.26, 1.53],
  [3.7, 0.6, 2.5, 1.44],
  [5.3, 0.65, 2.78, 1.36],
  [7.4, 0.7, 2.82, 1.17],
  [9, 0.73, 2.77, 1.17],
  [10.8, 0.78, 2.7, 1.24],
  [12.4, 0.74, 2.63, 1.34],
  [13.35, 0.6, 2.5, 1.45],
]
const intake: Section[] = [
  [5.25, 0.52, 2.45, 1.32],
  [6.6, 0.55, 2.45, 1.28],
  [8, 0.5, 2.4, 1.28],
  [9.6, 0.36, 2.3, 1.35],
  [10.9, 0.22, 2.2, 1.5],
]
const cone: Section[] = [
  [4.78, 0.01, 1.91, 1.89],
  [5.3, 0.2, 2.2, 1.6],
]
const canopy: Section[] = [
  [2.92, 0.03, 2.38, 2.32],
  [3.3, 0.28, 2.66, 2.3],
  [3.8, 0.42, 2.9, 2.3],
  [4.3, 0.41, 2.97, 2.4],
  [4.9, 0.25, 2.89, 2.55],
  [5.45, 0.03, 2.79, 2.7],
]
const fairing: Section[] = [
  [11.4, 0.04, 2.72, 2.6],
  [12.6, 0.13, 2.86, 2.6],
  [13.6, 0.14, 2.84, 2.6],
  [14, 0.12, 2.8, 2.62],
]
const wing: Station[] = [
  { y: 1.55, z: 0.5, front: 5.617, back: 13.07, thickness: 0.32 },
  { y: 1.52, z: 1.1, front: 6.577, back: 13.03, thickness: 0.28 },
  { y: 1.43, z: 4.565, front: 12.122, back: 12.821, thickness: 0.05 },
]
const strake: Station[] = [
  { y: 2.2, z: 0.95, front: 5.85, back: 6.8, thickness: 0.05 },
  { y: 2.34, z: 1.5, front: 6.7, back: 6.8, thickness: 0.02 },
]
const fin: Station[] = [
  { y: 2.6, z: 0, front: 8.5, back: 13.6, thickness: 0.26 },
  { y: 2.76, z: 0, front: 9.1, back: 13.62, thickness: 0.24 },
  { y: 3.12, z: 0, front: 10.2, back: 13.67, thickness: 0.2 },
  { y: 4.42, z: 0, front: 12.33, back: 13.84, thickness: 0.1 },
  { y: 4.55, z: 0, front: 12.4, back: 13.86, thickness: 0.09 },
  { y: 5.12, z: 0, front: 13.05, back: 13.94, thickness: 0.06 },
  { y: 5.2, z: 0, front: 13.3, back: 13.95, thickness: 0.05 },
]

export const mirage2000C = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), bodyGeometry({ sections: fairing }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      strut: [rod([0, 1.82, 0], [0.75, 1.82, 0], 0.018)],
      seams: [
        ...[2, 7.4, 10.9].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 3.55),
        ...wingSeams(fin, [[2, 1], [2, 0.76], [4, 0.68], [4, 1]]),
      ],
    },
    nozzle([[13.2, 0.58, 2.52, 1.44], [13.8, 0.52, 2.45, 1.53], [14.36, 0.42, 2.36, 1.6]]),
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, z: side * 0.57 }),
        ...[wing, strake].map((stations) => wingGeometry(stations, side)),
      ],
      dark: [bodyGeometry({ sections: cone, z: side * 0.76 })],
      black: [bodyGeometry({ sections: [[5.24, 0.44, 2.36, 1.41], [5.6, 0.44, 2.36, 1.41]], z: side * 0.57 })],
      seams: [
        ...wingSeams(wing, [[0.8, 0.87], [1.95, 0.6]], side),
        ...wingSeams(wing, [[1, 0.06], [2, 0.12]], side),
        ...wingSeams(wing, [[1.42, 0.8], [1.42, 1]], side),
      ],
    })),
    ...both((side) => gear(4.1, 0.2, side * 0.1, 0.12, [4.1, 1.5, 0])),
    ...both((side) => gear(9.1, 0.37, side * 1.7, 0.22, [9.1, 1.4, side * 1.1])),
  )

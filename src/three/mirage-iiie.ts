import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/mirage-iiie.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0.7, 0.02, 1.97, 1.93],
  [1.6, 0.3, 2.18, 1.65],
  [2.6, 0.44, 2.34, 1.5],
  [4, 0.57, 2.55, 1.34],
  [6, 0.62, 2.84, 1.24],
  [8, 0.6, 2.9, 1.26],
  [10, 0.58, 2.81, 1.28],
  [12, 0.6, 2.68, 1.33],
  [14, 0.6, 2.53, 1.42],
]
const intake: Section[] = [
  [5.1, 0.46, 2.54, 1.44],
  [7, 0.52, 2.58, 1.36],
  [9.4, 0.38, 2.42, 1.4],
  [11.6, 0.2, 2.2, 1.55],
]
const cone: Section[] = [
  [4.68, 0.01, 2, 1.98],
  [5.2, 0.17, 2.22, 1.76],
]
const canopy: Section[] = [
  [3.55, 0.03, 2.49, 2.41],
  [4, 0.3, 2.82, 2.38],
  [4.6, 0.41, 3.02, 2.45],
  [5.1, 0.39, 3.03, 2.5],
  [5.6, 0.23, 2.94, 2.65],
  [6, 0.03, 2.85, 2.77],
]
const wing: Station[] = [
  { y: 1.6, z: 0.5, front: 6.23, back: 13.05, thickness: 0.3 },
  { y: 1.6, z: 1.02, front: 7.12, back: 13, thickness: 0.27 },
  { y: 1.54, z: 3.98, front: 12.22, back: 12.76, thickness: 0.04 },
  { y: 1.535, z: 4.11, front: 12.4, back: 12.75, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.6, z: 0, front: 7.2, back: 13.6, thickness: 0.22 },
  { y: 2.78, z: 0, front: 7.75, back: 13.61, thickness: 0.21 },
  { y: 2.94, z: 0, front: 9, back: 13.62, thickness: 0.2 },
  { y: 4.36, z: 0, front: 12.6, back: 13.71, thickness: 0.07 },
  { y: 4.5, z: 0, front: 13.2, back: 13.75, thickness: 0.04 },
]

export const mirageIIIE = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      strut: [rod([0, 1.95, 0], [0.8, 1.95, 0], 0.018)],
      seams: [
        ...[2.2, 7.4, 11.6].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 4.3),
        ...wingSeams(fin, [[1.1, 0.88], [2.65, 0.6], [2.65, 1]]),
      ],
    },
    nozzle([[13.9, 0.55, 2.47, 1.48], [14.5, 0.52, 2.44, 1.52], [15.03, 0.44, 2.36, 1.6]]),
    gear(5, 0.27, 0, 0.18, [5.1, 1.4, 0.13]),
    ...both((side) => ({
      skin: [bodyGeometry({ sections: intake, z: side * 0.56 }), wingGeometry(wing, side)],
      dark: [bodyGeometry({ sections: cone, z: side * 0.74 })],
      black: [bodyGeometry({ sections: [[5.09, 0.38, 2.45, 1.53], [5.6, 0.38, 2.45, 1.53]], z: side * 0.57 })],
      seams: [
        ...wingSeams(wing, [[1.1, 0.06], [2, 0.3]], side),
        ...wingSeams(wing, [[1.05, 0.91], [1.95, 0.4]], side),
        ...wingSeams(wing, [[1.45, 0.84], [1.45, 1]], side),
      ],
    })),
    ...both((side) => gear(9.7, 0.4, side * 1.57, 0.22, [9.4, 1.55, side * 1.25])),
  )

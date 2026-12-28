import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/su-35s.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 2.32, 2.28],
  [0.6, 0.24, 2.48, 2.15],
  [1.3, 0.45, 2.64, 2.02],
  [2.5, 0.71, 2.82, 1.88],
  [4, 0.84, 3.05, 1.74],
  [5.6, 0.87, 3.36, 1.67],
  [6.8, 0.86, 3.55, 1.71],
  [9, 0.79, 3.48, 1.83],
  [11.5, 0.61, 3.21, 1.94],
  [15, 0.56, 2.96, 2.1],
  [18, 0.5, 2.84, 2.28],
  [21.4, 0.28, 2.72, 2.41],
  [21.9, 0.06, 2.6, 2.55],
]
const intake: Section[] = [
  [9, 0.59, 2.52, 1.11, 8],
  [11.4, 0.6, 2.65, 1.05, 7],
  [13.6, 0.6, 2.6, 1.08, 5],
  [16, 0.58, 2.5, 1.18, 3],
  [18.1, 0.56, 2.42, 1.27, 2],
]
const canopy: Section[] = [
  [3.9, 0.03, 3.05, 2.97],
  [4.5, 0.36, 3.45, 2.9],
  [5.3, 0.53, 3.76, 2.95],
  [6, 0.51, 3.82, 3.05],
  [6.8, 0.31, 3.7, 3.2],
  [7.5, 0.03, 3.54, 3.46],
]
const rail: Section[] = [
  [14, 0.02, 2.75, 2.71],
  [14.25, 0.09, 2.82, 2.64],
  [16.9, 0.09, 2.82, 2.64],
]
const shelf: Station[] = [
  { y: 2.72, z: 0.3, front: 4.8, back: 18.4, thickness: 0.44 },
  { y: 2.72, z: 0.6, front: 5.4, back: 18.4, thickness: 0.44 },
  { y: 2.72, z: 1, front: 7.2, back: 18.4, thickness: 0.44 },
  { y: 2.72, z: 1.5, front: 8.4, back: 18.3, thickness: 0.42 },
  { y: 2.72, z: 1.9, front: 9.3, back: 18.2, thickness: 0.38 },
  { y: 2.72, z: 2.24, front: 10.06, back: 17.6, thickness: 0.32 },
]
const wing: Station[] = [
  { y: 2.7, z: 1.8, front: 9.8, back: 15.9, thickness: 0.33 },
  { y: 2.7, z: 2.3, front: 10.18, back: 15.93, thickness: 0.32 },
  { y: 2.725, z: 7.48, front: 14.12, back: 16.2, thickness: 0.08 },
]
const tailplane: Station[] = [
  { y: 2.13, z: 1.7, front: 15.45, back: 18.75, thickness: 0.16 },
  { y: 2.13, z: 4.7, front: 18.87, back: 20.4, thickness: 0.06 },
  { y: 2.13, z: 4.9, front: 19.1, back: 20.2, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.5, z: 2.27, front: 13.4, back: 18.6, thickness: 0.22 },
  { y: 2.95, z: 2.28, front: 14.3, back: 18.7, thickness: 0.2 },
  { y: 3.16, z: 2.28, front: 15.4, back: 18.75, thickness: 0.18 },
  { y: 5.72, z: 2.3, front: 17.5, back: 19.3, thickness: 0.06 },
  { y: 5.9, z: 2.3, front: 18, back: 19.2, thickness: 0.04 },
]
const ventral: Station[] = [
  { y: 2, z: 2.18, front: 15.1, back: 17.9, thickness: 0.07 },
  { y: 1.8, z: 2.2, front: 15.28, back: 17.7, thickness: 0.07 },
  { y: 1.12, z: 2.27, front: 15.8, back: 17.2, thickness: 0.03 },
]

export const su35S = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage })],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[2.5, 8.4, 20].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 5.05),
      ],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.9, z: side * 1.47 }),
        bodyGeometry({ sections: rail, z: side * 7.56 }),
        ...[shelf, wing, tailplane, fin, ventral].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[9.01, 0.49, 2.42, 1.21], [10.6, 0.49, 2.42, 1.21]], shape: 8, rake: 0.82, z: side * 1.47 })],
      seams: [
        ...wingSeams(wing, [[1, 0.08], [2, 0.16]], side),
        ...wingSeams(wing, [[1, 0.78], [2, 0.66]], side),
        ...wingSeams(wing, [[1.45, 0.75], [1.45, 1]], side),
        ...wingSeams(fin, [[2, 0.76], [2.65, 0.58], [2.65, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[18, 0.56, 2.41, 1.28], [18.9, 0.52, 2.33, 1.36], [19.9, 0.42, 2.25, 1.45]], side * 1.36)),
    gear(5.5, 0.34, 0, 0.24, [5.6, 1.9, 0.16]),
    ...both((side) => gear(13.2, 0.5, side * 2.1, 0.36, [13.1, 1.8, side * 1.95])),
  )

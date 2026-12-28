import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/f-105d.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 2.04, 2],
  [1.4, 0.32, 2.36, 1.74],
  [3, 0.56, 2.68, 1.54],
  [4.4, 0.72, 2.92, 1.47],
  [7.4, 0.9, 3.48, 1.42],
  [10, 0.86, 3.46, 1.42],
  [12, 0.75, 3.37, 1.44],
  [15, 0.86, 3.18, 1.53],
  [17.8, 0.7, 3, 1.68],
]
const canopy: Section[] = [
  [4.4, 0.03, 2.95, 2.87],
  [5, 0.32, 3.38, 2.85],
  [5.8, 0.45, 3.65, 2.9],
  [6.6, 0.43, 3.7, 3.1],
  [7.3, 0.24, 3.6, 3.3],
  [7.8, 0.03, 3.5, 3.42],
]
const wing: Station[] = [
  { y: 2.4, z: 0.5, front: 8.7, back: 12.76, thickness: 0.36 },
  { y: 2.38, z: 1.96, front: 9, back: 13.16, thickness: 0.3 },
  { y: 2.33, z: 5.05, front: 12.25, back: 13.98, thickness: 0.08 },
  { y: 2.32, z: 5.325, front: 12.7, back: 13.9, thickness: 0.04 },
]
const root: Station[] = [
  { y: 2.45, z: 0.6, front: 8.8, back: 12, thickness: 0.5 },
  { y: 2.42, z: 1.7, front: 7.7, back: 12.6, thickness: 0.44 },
  { y: 2.4, z: 1.96, front: 9, back: 12.6, thickness: 0.28 },
]
const slot: Station[] = [
  { y: 2.45, z: 0.75, front: 8.61, back: 9.1, thickness: 0.26 },
  { y: 2.42, z: 1.66, front: 7.7, back: 8.2, thickness: 0.22 },
]
const tailplane: Station[] = [
  { y: 2.09, z: 0.4, front: 14.8, back: 17.9, thickness: 0.16 },
  { y: 2.06, z: 2.4, front: 17.55, back: 19.63, thickness: 0.06 },
  { y: 2.06, z: 2.65, front: 17.9, back: 19.2, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 3.1, z: 0, front: 12.5, back: 18.02, thickness: 0.24 },
  { y: 3.32, z: 0, front: 13.28, back: 18.08, thickness: 0.23 },
  { y: 3.6, z: 0, front: 14.4, back: 18.14, thickness: 0.21 },
  { y: 5.7, z: 0, front: 16.51, back: 18.6, thickness: 0.08 },
  { y: 5.99, z: 0, front: 16.8, back: 18.5, thickness: 0.04 },
]
const ventral: Station[] = [
  { y: 1.8, z: 0, front: 14.25, back: 17.65, thickness: 0.08 },
  { y: 1.6, z: 0, front: 14.6, back: 17.56, thickness: 0.08 },
  { y: 1.02, z: 0, front: 15.6, back: 17.2, thickness: 0.04 },
]

export const f105D = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin), wingGeometry(ventral)],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[2.8, 8.6, 12.6, 15.4].map((x) => bodySeam({ sections: fuselage }, x)),
        ...[5.3, 6.6].map((x) => bodySeam({ sections: canopy }, x)),
        ...wingSeams(fin, [[1.2, 0.84], [2.95, 0.72]]),
      ],
    },
    nozzle([[17.5, 0.63, 2.93, 1.75], [18.4, 0.59, 2.88, 1.81], [19.2, 0.5, 2.8, 1.9]]),
    gear(6.4, 0.34, 0, 0.2, [6.4, 1.6, 0.14]),
    ...both((side) => ({
      skin: [wing, root, tailplane].map((stations) => wingGeometry(stations, side)),
      // Щілина повітрозабірника в корені крила.
      black: [wingGeometry(slot, side)],
      seams: [
        ...wingSeams(wing, [[1.1, 0.09], [2, 0.18]], side),
        ...wingSeams(wing, [[0.6, 0.83], [2, 0.72]], side),
        ...wingSeams(wing, [[1.5, 0.76], [1.5, 1]], side),
      ],
    })),
    ...both((side) => gear(11.8, 0.44, side * 2.6, 0.28, [11.6, 2.25, side * 2.25])),
  )

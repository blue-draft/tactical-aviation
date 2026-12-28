import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/f-2a.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 1.92, 1.88],
  [1.4, 0.34, 2.19, 1.67],
  [3, 0.56, 2.44, 1.5],
  [5, 0.7, 2.78, 1.4],
  [6.4, 0.8, 2.94, 1.33],
  [8, 0.9, 2.92, 1.2],
  [11.6, 0.9, 2.66, 1.3],
  [14, 0.66, 2.42, 1.4],
]
const intake: Section[] = [
  [4.9, 0.68, 1.54, 0.9, 3],
  [7, 0.74, 1.62, 0.88, 3],
  [9.2, 0.7, 1.6, 1.08, 2.8],
  [10.6, 0.45, 1.6, 1.3, 2.5],
]
const canopy: Section[] = [
  [3, 0.03, 2.43, 2.35],
  [3.6, 0.34, 2.87, 2.35],
  [4.5, 0.47, 3.17, 2.4],
  [5.2, 0.45, 3.21, 2.55],
  [6, 0.27, 3.09, 2.7],
  [6.7, 0.03, 2.92, 2.84],
]
const wing: Station[] = [
  { y: 2.13, z: 0.35, front: 3.6, back: 11.65, thickness: 0.2 },
  { y: 2.13, z: 0.56, front: 4.2, back: 11.6, thickness: 0.2 },
  { y: 2.12, z: 1.1, front: 6.6, back: 11.5, thickness: 0.24 },
  { y: 2.07, z: 5.1, front: 9, back: 10.7, thickness: 0.08 },
  { y: 2.06, z: 5.5625, front: 9.02, back: 10.7, thickness: 0.06 },
]
const tailplane: Station[] = [
  { y: 1.86, z: 0.5, front: 11.8, back: 14.8, thickness: 0.14 },
  { y: 1.81, z: 2.5, front: 13.8, back: 15.52, thickness: 0.06 },
  { y: 1.8, z: 2.9, front: 14.2, back: 15.1, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.55, z: 0, front: 9.2, back: 14.38, thickness: 0.22 },
  { y: 2.72, z: 0, front: 9.9, back: 14.42, thickness: 0.21 },
  { y: 2.94, z: 0, front: 11.2, back: 14.47, thickness: 0.19 },
  { y: 4.7, z: 0, front: 12.94, back: 14.9, thickness: 0.08 },
  { y: 4.97, z: 0, front: 13.2, back: 14.6, thickness: 0.04 },
]
const ventral: Station[] = [
  { y: 1.55, z: 0.65, front: 11.25, back: 13.35, thickness: 0.06 },
  { y: 1.4, z: 0.75, front: 11.45, back: 13.25, thickness: 0.06 },
  { y: 0.92, z: 1.06, front: 12, back: 12.9, thickness: 0.03 },
]

export const f2A = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), bodyGeometry({ sections: intake, rake: 0.38 }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      black: [bodyGeometry({ sections: [[4.91, 0.57, 1.45, 1], [5.5, 0.57, 1.45, 1]], shape: 3, rake: 0.34 })],
      seams: [
        ...[2.4, 7.6, 10.2, 12.4].map((x) => bodySeam({ sections: fuselage }, x)),
        ...[4.15, 5.7].map((x) => bodySeam({ sections: canopy }, x)),
        ...wingSeams(fin, [[1.2, 0.84], [2.95, 0.72]]),
      ],
    },
    nozzle([[13.9, 0.58, 2.35, 1.45], [14.6, 0.55, 2.31, 1.49], [15.3, 0.45, 2.23, 1.57]]),
    gear(4.9, 0.26, 0, 0.18, [5.4, 1, 0.12]),
    ...both((side) => ({
      skin: [wing, tailplane, ventral].map((stations) => wingGeometry(stations, side)),
      seams: [
        ...wingSeams(wing, [[2.1, 0.08], [3, 0.14]], side),
        ...wingSeams(wing, [[2.1, 0.86], [3, 0.65]], side),
        ...wingSeams(wing, [[2.5, 0.8], [2.5, 1]], side),
      ],
    })),
    ...both((side) => gear(9, 0.38, side * 1.18, 0.27, [8.6, 1.2, side * 0.6])),
  )

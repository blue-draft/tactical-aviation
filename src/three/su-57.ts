import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/su-57.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.01, 1.91, 1.89, 1.5],
  [1.2, 0.3, 2.2, 1.62, 1.5],
  [2.6, 0.6, 2.44, 1.46, 1.5],
  [4, 0.77, 2.65, 1.4, 1.5],
  [5.6, 0.9, 2.85, 1.4, 1.55],
  [6.8, 0.88, 2.96, 1.45, 1.7],
  [9, 0.8, 2.9, 1.56, 1.9],
  [12, 0.6, 2.67, 1.64, 2],
  [15, 0.52, 2.46, 1.7, 2],
  [17.5, 0.44, 2.32, 1.82, 2],
  [19.6, 0.26, 2.22, 1.92, 2],
  [20.1, 0.06, 2.11, 2.04, 2],
]
const intake: Section[] = [
  [7.6, 0.62, 2.14, 1.07, 6],
  [10, 0.7, 2.24, 1.03, 5],
  [13, 0.7, 2.28, 1.07, 4],
  [15.5, 0.64, 2.32, 1.16, 3],
  [17.3, 0.55, 2.36, 1.25, 2],
]
const canopy: Section[] = [
  [3.4, 0.03, 2.6, 2.52],
  [4.1, 0.36, 2.93, 2.48],
  [5, 0.48, 3.12, 2.5],
  [5.6, 0.46, 3.14, 2.6],
  [6.4, 0.27, 3.05, 2.75],
  [7.1, 0.03, 2.95, 2.86],
]
const shelf: Station[] = [
  { y: 2.2, z: 0.5, front: 5, back: 17.3, thickness: 0.42 },
  { y: 2.2, z: 0.8, front: 5.4, back: 17.3, thickness: 0.42 },
  { y: 2.2, z: 1.7, front: 6.6, back: 17.25, thickness: 0.4 },
  { y: 2.2, z: 2.3, front: 7.86, back: 17.1, thickness: 0.36 },
  { y: 2.2, z: 2.84, front: 9, back: 16.4, thickness: 0.3 },
]
const wing: Station[] = [
  { y: 2.2, z: 2, front: 8.07, back: 16.4, thickness: 0.33 },
  { y: 2.2, z: 2.8, front: 9, back: 16.38, thickness: 0.3 },
  { y: 2.17, z: 6.7, front: 13.55, back: 15.5, thickness: 0.07 },
  { y: 2.17, z: 7.05, front: 14, back: 15.2, thickness: 0.04 },
]
const tailplane: Station[] = [
  { y: 2.08, z: 1.9, front: 15.1, back: 18.5, thickness: 0.16 },
  { y: 2.05, z: 4.7, front: 17.9, back: 19.8, thickness: 0.05 },
  { y: 2.05, z: 5.2, front: 18.4, back: 19.3, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.2, z: 2.17, front: 14.2, back: 17.84, thickness: 0.2 },
  { y: 2.4, z: 2.24, front: 14.6, back: 17.93, thickness: 0.19 },
  { y: 2.78, z: 2.37, front: 15.4, back: 18.1, thickness: 0.17 },
  { y: 3.9, z: 2.74, front: 16.45, back: 18.6, thickness: 0.09 },
  { y: 4.6, z: 2.97, front: 17.1, back: 18.1, thickness: 0.03 },
]

export const su57 = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage })],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [...[2.4, 7.8, 10.6].map((x) => bodySeam({ sections: fuselage }, x)), bodySeam({ sections: canopy }, 4.7)],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 1.1, z: side * 1.71 }),
        ...[shelf, wing, tailplane, fin].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[7.62, 0.53, 2.05, 1.16], [9.2, 0.53, 2.05, 1.16]], shape: 6, rake: 1.0, z: side * 1.71 })],
      seams: [
        ...wingSeams(wing, [[1, 0.08], [2, 0.15]], side),
        ...wingSeams(wing, [[1, 0.8], [2, 0.65]], side),
        ...wingSeams(wing, [[1.5, 0.74], [1.5, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[17.2, 0.56, 2.38, 1.24], [18.2, 0.51, 2.29, 1.34], [19.2, 0.4, 2.2, 1.44]], side * 1.69)),
    ...both((side) => gear(5.3, 0.34, side * 0.15, 0.18, [5.4, 1.5, 0])),
    ...both((side) => gear(12.6, 0.5, side * 2, 0.32, [12.4, 1.4, side * 1.75])),
  )

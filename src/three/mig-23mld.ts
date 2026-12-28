import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/mig-23mld.tsx`. Перерізи між видами приблизні. Крило розкладене. */
const fuselage: Section[] = [
  [0, 0.02, 1.94, 1.9],
  [1.4, 0.34, 2.24, 1.61],
  [3, 0.6, 2.5, 1.37],
  [4.6, 0.71, 2.79, 1.19],
  [5.8, 0.76, 2.97, 1.16],
  [8, 0.86, 3.02, 1.16],
  [12, 0.88, 2.94, 1.18],
  [15, 0.72, 2.76, 1.42],
]
const intake: Section[] = [
  [4.8, 0.33, 2.56, 1.34, 5],
  [6, 0.38, 2.6, 1.27, 5],
  [10, 0.28, 2.4, 1.42, 3],
  [11.6, 0.1, 2.2, 1.6, 2],
]
const canopy: Section[] = [
  [3.1, 0.03, 2.55, 2.47],
  [3.7, 0.32, 2.91, 2.45],
  [4.4, 0.44, 3.1, 2.5],
  [5, 0.4, 3.12, 2.6],
  [5.5, 0.23, 3.05, 2.75],
  [6, 0.03, 2.99, 2.91],
]
const glove: Station[] = [
  { y: 2.66, z: 0.5, front: 5, back: 11.05, thickness: 0.3 },
  { y: 2.66, z: 0.9, front: 5.8, back: 10.95, thickness: 0.3 },
  { y: 2.65, z: 1.4, front: 6.84, back: 10.8, thickness: 0.28 },
  { y: 2.64, z: 1.9, front: 7.89, back: 9.6, thickness: 0.2 },
  { y: 2.64, z: 2.05, front: 8.25, back: 9.1, thickness: 0.05 },
]
const wing: Station[] = [
  { y: 2.64, z: 1.2, front: 7.48, back: 10.8, thickness: 0.27 },
  { y: 2.64, z: 1.6, front: 7.64, back: 10.81, thickness: 0.26 },
  { y: 2.44, z: 6.8, front: 9.66, back: 11, thickness: 0.07 },
  { y: 2.43, z: 6.9825, front: 9.9, back: 10.8, thickness: 0.03 },
]
const tailplane: Station[] = [
  { y: 2.08, z: 0.5, front: 11.96, back: 15.27, thickness: 0.16 },
  { y: 2.07, z: 2.6, front: 15.02, back: 16.7, thickness: 0.06 },
  { y: 2.07, z: 2.86, front: 15.4, back: 16.3, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.85, z: 0, front: 10.6, back: 14.92, thickness: 0.2 },
  { y: 3, z: 0, front: 11.05, back: 14.96, thickness: 0.19 },
  { y: 3.3, z: 0, front: 12.2, back: 15.05, thickness: 0.17 },
  { y: 4.5, z: 0, front: 13.3, back: 15.4, thickness: 0.08 },
  { y: 4.82, z: 0, front: 13.6, back: 15.2, thickness: 0.04 },
]
const ventral: Station[] = [
  { y: 1.4, z: 0, front: 11.75, back: 14.85, thickness: 0.08 },
  { y: 1.24, z: 0, front: 12, back: 14.72, thickness: 0.08 },
  { y: 0.66, z: 0, front: 12.8, back: 14.4, thickness: 0.04 },
]

export const mig23MLD = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin), wingGeometry(ventral)],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[2, 7.4, 12.8].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 4),
        ...wingSeams(fin, [[1.2, 0.83], [2.95, 0.78]]),
      ],
    },
    nozzle([[14.8, 0.64, 2.68, 1.5], [15.4, 0.61, 2.66, 1.55], [15.9, 0.54, 2.6, 1.66]]),
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.05, z: side * 0.8 }),
        ...[glove, wing, tailplane].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[4.79, 0.25, 2.47, 1.43], [5.4, 0.25, 2.47, 1.43]], shape: 5, rake: 0.05, z: side * 0.81 })],
      seams: [
        ...wingSeams(wing, [[1.15, 0.13], [2, 0.23]], side),
        ...wingSeams(wing, [[1.15, 0.81], [2, 0.7]], side),
        ...wingSeams(wing, [[1.5, 0.76], [1.5, 1]], side),
      ],
    })),
    ...both((side) => gear(4.4, 0.27, side * 0.115, 0.15, [4.5, 1.3, 0])),
    ...both((side) => gear(10.2, 0.42, side * 1.36, 0.26, [10, 1.35, side * 0.8])),
  )

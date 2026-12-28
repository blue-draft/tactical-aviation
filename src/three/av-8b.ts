import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/av-8b.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 1.42, 1.38],
  [0.9, 0.25, 1.67, 1.12],
  [1.8, 0.4, 1.92, 0.97],
  [3.4, 0.6, 2.32, 0.85],
  [4.6, 0.68, 2.63, 0.82],
  [6, 0.73, 2.68, 0.86],
  [8.4, 0.68, 2.5, 0.95],
  [10.4, 0.5, 2.28, 1.17],
  [12, 0.34, 2.1, 1.4],
  [13.2, 0.2, 1.97, 1.55],
  [14.12, 0.05, 1.82, 1.7],
]
const intake: Section[] = [
  [3.65, 0.55, 2.22, 0.94],
  [4.2, 0.62, 2.26, 0.91],
  [5, 0.62, 2.24, 0.93],
  [7.6, 0.46, 2.05, 1.1],
  [9.2, 0.2, 1.85, 1.35],
]
const canopy: Section[] = [
  [2, 0.03, 1.99, 1.91],
  [2.5, 0.35, 2.44, 1.9],
  [3.3, 0.5, 2.75, 2],
  [3.9, 0.47, 2.8, 2.15],
  [4.5, 0.27, 2.74, 2.4],
  [5, 0.03, 2.67, 2.59],
]
const outrigger: Section[] = [
  [7.3, 0.03, 2.12, 2.06],
  [7.7, 0.09, 2.18, 2],
  [9.7, 0.09, 2.17, 2],
  [10.1, 0.03, 2.11, 2.06],
]
const wing: Station[] = [
  { y: 2.45, z: 0.3, front: 5.2, back: 9.93, thickness: 0.36 },
  { y: 2.42, z: 0.5, front: 5.4, back: 9.9, thickness: 0.36 },
  { y: 2.31, z: 1.2, front: 6, back: 9.8, thickness: 0.32 },
  { y: 1.84, z: 4.4, front: 8, back: 9.35, thickness: 0.12 },
  { y: 1.805, z: 4.625, front: 8.2, back: 9.15, thickness: 0.06 },
]
const tailplane: Station[] = [
  { y: 1.8, z: 0.2, front: 11.1, back: 13.28, thickness: 0.13 },
  { y: 1.52, z: 1.9, front: 12.62, back: 13.8, thickness: 0.06 },
  { y: 1.49, z: 2.1, front: 12.8, back: 13.6, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2, z: 0, front: 9.5, back: 13, thickness: 0.16 },
  { y: 2.2, z: 0, front: 9.9, back: 13.08, thickness: 0.15 },
  { y: 2.44, z: 0, front: 11, back: 13.17, thickness: 0.13 },
  { y: 3.3, z: 0, front: 12.16, back: 13.4, thickness: 0.07 },
  { y: 3.55, z: 0, front: 12.5, back: 13.2, thickness: 0.04 },
]
const ventral: Station[] = [
  { y: 1.5, z: 0, front: 10.6, back: 12.55, thickness: 0.07 },
  { y: 1.35, z: 0, front: 10.86, back: 12.48, thickness: 0.07 },
  { y: 0.92, z: 0, front: 11.4, back: 12.2, thickness: 0.04 },
]

export const av8B = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin), wingGeometry(ventral)],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[1.4, 10.4, 12].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 3),
        ...wingSeams(fin, [[1.1, 0.83], [3.4, 0.72]]),
      ],
    },
    // Чотири поворотні сопла з боків фюзеляжу, повернуті назад.
    ...both((side) => nozzle([[5.2, 0.13, 1.7, 1.3, 4], [5.7, 0.2, 1.74, 1.24, 4], [6.3, 0.17, 1.68, 1.26, 5]], side * 1.18)),
    ...both((side) => nozzle([[7.3, 0.13, 1.66, 1.24, 4], [7.8, 0.2, 1.7, 1.2, 4], [8.5, 0.17, 1.62, 1.2, 5]], side * 1.02)),
    gear(3.6, 0.29, 0, 0.2, [3.6, 1.1, 0.14]),
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, z: side * 0.62 }),
        bodyGeometry({ sections: outrigger, z: side * 2.6 }),
        ...[wing, tailplane].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[3.64, 0.47, 2.13, 1.03], [4.1, 0.47, 2.13, 1.03]], z: side * 0.63 })],
      seams: [
        ...wingSeams(wing, [[1.1, 0.1], [3, 0.2]], side),
        ...wingSeams(wing, [[1.1, 0.79], [3, 0.6]], side),
        ...wingSeams(wing, [[2.6, 0.68], [2.6, 1]], side),
      ],
    })),
    ...both((side) => gear(7.3, 0.35, side * 0.13, 0.18, [7.3, 1.1, 0])),
    ...both((side) => gear(8.6, 0.17, side * 2.6, 0.13, [8.6, 2.05, side * 2.6])),
  )

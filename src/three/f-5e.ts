import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/f-5e.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 1.48, 1.44, 2],
  [1, 0.2, 1.65, 1.22, 2],
  [2.2, 0.36, 1.84, 1.06, 2],
  [4, 0.5, 2.14, 0.9, 2],
  [6.2, 0.6, 2.46, 0.86, 2],
  [8.8, 0.57, 2.4, 0.86, 2.1],
  [11.5, 0.67, 2.09, 0.95, 2.4],
  [13.5, 0.61, 1.88, 1.07, 2.7],
]
const intake: Section[] = [
  [5.9, 0.3, 2.02, 1.21, 4],
  [7, 0.36, 2.07, 1.1, 4],
  [9, 0.32, 1.96, 1.1, 3],
  [11.6, 0.1, 1.65, 1.25, 2],
]
const canopy: Section[] = [
  [3.5, 0.03, 2.07, 1.99],
  [4.1, 0.29, 2.5, 1.98],
  [4.8, 0.4, 2.72, 2.05],
  [5.5, 0.37, 2.73, 2.15],
  [6.1, 0.22, 2.61, 2.3],
  [6.6, 0.03, 2.46, 2.38],
]
const rail: Section[] = [
  [8.2, 0.02, 1.28, 1.24],
  [8.4, 0.062, 1.33, 1.19],
  [10.9, 0.062, 1.33, 1.19],
]
const lex: Station[] = [
  { y: 1.33, z: 0.3, front: 4.9, back: 10, thickness: 0.12 },
  { y: 1.33, z: 0.5, front: 5.2, back: 10, thickness: 0.12 },
  { y: 1.33, z: 1.16, front: 6.6, back: 9.9, thickness: 0.12 },
  { y: 1.32, z: 1.5, front: 7.65, back: 9, thickness: 0.05 },
]
const wing: Station[] = [
  { y: 1.33, z: 0.4, front: 6.97, back: 10.54, thickness: 0.17 },
  { y: 1.32, z: 0.8, front: 7.2, back: 10.5, thickness: 0.17 },
  { y: 1.27, z: 3.95, front: 9, back: 10.2, thickness: 0.06 },
]
const tailplane: Station[] = [
  { y: 1.11, z: 0.3, front: 11.26, back: 13.86, thickness: 0.1 },
  { y: 1.09, z: 1.95, front: 13.26, back: 14.69, thickness: 0.05 },
  { y: 1.09, z: 2.15, front: 13.5, back: 14.4, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.05, z: 0, front: 8.7, back: 13.27, thickness: 0.17 },
  { y: 2.28, z: 0, front: 9.5, back: 13.32, thickness: 0.16 },
  { y: 2.5, z: 0, front: 10.8, back: 13.36, thickness: 0.15 },
  { y: 3.8, z: 0, front: 12.03, back: 13.6, thickness: 0.07 },
  { y: 4.08, z: 0, front: 12.3, back: 13.5, thickness: 0.04 },
]

export const f5E = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[1.8, 7.6, 10, 12].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 4.4),
        ...wingSeams(fin, [[1.2, 0.83], [2.95, 0.74]]),
      ],
    },
    gear(3.9, 0.26, 0, 0.18, [3.9, 1.1, 0.12]),
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.1, z: side * 0.6 }),
        bodyGeometry({ sections: rail, z: side * 4 }),
        ...[lex, wing, tailplane].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[5.89, 0.22, 1.93, 1.29], [6.5, 0.22, 1.93, 1.29]], shape: 4, rake: 0.1, z: side * 0.61 })],
      seams: [
        ...wingSeams(wing, [[1.3, 0.1], [2, 0.16]], side),
        ...wingSeams(wing, [[1.05, 0.79], [2, 0.63]], side),
        ...wingSeams(wing, [[1.5, 0.72], [1.5, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[13.3, 0.27, 1.79, 1.15], [13.8, 0.25, 1.77, 1.18], [14.3, 0.19, 1.71, 1.25]], side * 0.32)),
    ...both((side) => gear(8.6, 0.33, side * 1.7, 0.2, [8.6, 1.28, side * 1.4])),
  )

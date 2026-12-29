import { assemble, both, gear, propeller, tailWheel } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/bf-109g.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 1.59, 1.55],
  [0.2, 0.22, 1.79, 1.35],
  [0.65, 0.36, 1.94, 1.19],
  [1.2, 0.385, 1.99, 1.03],
  [2.4, 0.42, 2.04, 1],
  [3.5, 0.42, 2.09, 1],
  [4.8, 0.4, 2.18, 1.01],
  [6.8, 0.22, 1.98, 1.17],
  [8.4, 0.06, 1.75, 1.42],
  [8.75, 0.03, 1.68, 1.5],
]
const canopy: Section[] = [
  [3.42, 0.18, 2.1, 1.95],
  [3.75, 0.26, 2.41, 1.95],
  [4.6, 0.26, 2.42, 1.95],
  [5, 0.12, 2.2, 2.05],
]
const cooler: Section[] = [
  [1.12, 0.2, 1.15, 0.88],
  [1.3, 0.25, 1.15, 0.84],
  [1.85, 0.25, 1.15, 0.84],
  [2.3, 0.18, 1.1, 1],
]
const bulge: Section[] = [
  [2.05, 0.02, 1.98, 1.88],
  [2.35, 0.11, 2.07, 1.85],
  [2.6, 0.1, 2.06, 1.85],
  [2.85, 0.02, 2, 1.9],
]
const radiator: Section[] = [
  [3.1, 0.33, 1.35, 1.09],
  [3.5, 0.35, 1.34, 1.05],
  [4, 0.33, 1.35, 1.12],
]
const wing: Station[] = [
  { y: 1.2, z: 0.3, front: 2.19, back: 4.42, thickness: 0.3 },
  { y: 1.76, z: 4.4, front: 2.6, back: 3.73, thickness: 0.12 },
  { y: 1.79, z: 4.7, front: 2.66, back: 3.68, thickness: 0.08 },
  { y: 1.805, z: 4.9625, front: 2.98, back: 3.42, thickness: 0.03 },
]
const tailplane: Station[] = [
  { y: 2.07, z: 0, front: 7.18, back: 8.4, thickness: 0.1 },
  { y: 2.08, z: 1.2, front: 7.47, back: 8.3, thickness: 0.05 },
  { y: 2.08, z: 1.4, front: 7.55, back: 8.22, thickness: 0.04 },
  { y: 2.08, z: 1.5, front: 7.75, back: 8.05, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 1.42, z: 0, front: 7.6, back: 8.45, thickness: 0.06 },
  { y: 1.6, z: 0, front: 7.2, back: 8.88, thickness: 0.12 },
  { y: 1.8, z: 0, front: 6.9, back: 8.92, thickness: 0.13 },
  { y: 2, z: 0, front: 7.55, back: 8.95, thickness: 0.1 },
  { y: 2.4, z: 0, front: 7.9, back: 8.8, thickness: 0.06 },
  { y: 2.52, z: 0, front: 8, back: 8.66, thickness: 0.04 },
  { y: 2.6, z: 0, front: 8.2, back: 8.45, thickness: 0.02 },
]

export const bf109G = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy, shape: 3.5 })],
      // Масляний радіатор під двигуном.
      dark: [bodyGeometry({ sections: cooler, shape: 4 })],
      black: [bodyGeometry({ sections: [[1.11, 0.17, 1.12, 0.91], [1.4, 0.17, 1.12, 0.91]], shape: 4 })],
      seams: [
        ...[0.65, 2.6, 6.2].map((x) => bodySeam({ sections: fuselage }, x)),
        ...[3.75, 4.2, 4.6].map((x) => bodySeam({ sections: canopy, shape: 3.5 }, x)),
        ...wingSeams(fin, [[1.5, 0.55], [5, 0.5]]),
      ],
    },
    propeller(0.5, 1.57, 1.5, 3, 'down'),
    tailWheel(7.55, 0.95, [7.45, 1.35, 0]),
    ...both((side) => ({
      skin: [
        ...[wing, tailplane].map((stations) => wingGeometry(stations, side)),
        // Обтічники над кулеметами.
        bodyGeometry({ sections: bulge, z: side * 0.2 }),
      ],
      dark: [
        // Вихлопні патрубки.
        rod([1, 1.5, side * 0.375], [2.3, 1.5, side * 0.41], 0.04),
        // Радіатор під крилом.
        bodyGeometry({ sections: radiator, shape: 5, z: side * 1.65 }),
      ],
      seams: [
        ...wingSeams(wing, [[0.25, 0.68], [1.8, 0.7]], side),
        ...wingSeams(wing, [[0.5, 0.7], [0.5, 1]], side),
        ...wingSeams(tailplane, [[0.1, 0.65], [2, 0.6]], side),
      ],
    })),
    ...both((side) => gear(1.9, 0.33, side * 0.96, 0.18, [2.1, 1.2, side * 0.45])),
  )

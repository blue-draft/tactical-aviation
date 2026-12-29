import { assemble, both, gear, propeller, tailWheel } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/spitfire-mk5b.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 1.86, 1.82],
  [0.2, 0.23, 2.07, 1.6],
  [0.65, 0.34, 2.2, 1.46],
  [1.2, 0.36, 2.23, 1.4],
  [2.6, 0.42, 2.3, 1.28],
  [3.9, 0.42, 2.38, 1.23],
  [5.1, 0.4, 2.46, 1.21],
  [6.8, 0.26, 2.27, 1.31],
  [8.6, 0.07, 2, 1.55],
  [8.9, 0.03, 1.9, 1.68],
]
const canopy: Section[] = [
  [3.7, 0.05, 2.38, 2.3],
  [4, 0.24, 2.66, 2.15],
  [4.4, 0.29, 2.8, 2.15],
  [4.8, 0.26, 2.75, 2.2],
  [5.3, 0.04, 2.48, 2.4],
]
const radiator: Section[] = [
  [3.3, 0.28, 1.55, 1.18],
  [3.6, 0.3, 1.55, 1.14],
  [4.3, 0.3, 1.55, 1.15],
  [4.7, 0.27, 1.55, 1.38],
]
const wing: Station[] = [
  { y: 1.42, z: 0.3, front: 2.38, back: 5.33, thickness: 0.28 },
  { y: 1.5, z: 1.2, front: 2.62, back: 5.08, thickness: 0.25 },
  { y: 1.58, z: 2, front: 2.67, back: 4.95, thickness: 0.21 },
  { y: 1.66, z: 2.75, front: 2.72, back: 4.85, thickness: 0.18 },
  { y: 1.8, z: 3.95, front: 2.88, back: 4.57, thickness: 0.13 },
  { y: 1.86, z: 4.5, front: 3.01, back: 4.38, thickness: 0.1 },
  { y: 1.9, z: 4.85, front: 3.11, back: 4.26, thickness: 0.08 },
  { y: 1.94, z: 5.15, front: 3.24, back: 4.12, thickness: 0.06 },
  { y: 1.965, z: 5.4, front: 3.4, back: 3.96, thickness: 0.045 },
  { y: 1.985, z: 5.615, front: 3.66, back: 3.79, thickness: 0.025 },
]
const tailplane: Station[] = [
  { y: 2.04, z: 0, front: 7.4, back: 8.7, thickness: 0.1 },
  { y: 2.04, z: 0.72, front: 7.48, back: 8.74, thickness: 0.08 },
  { y: 2.04, z: 1.17, front: 7.61, back: 8.62, thickness: 0.06 },
  { y: 2.04, z: 1.35, front: 7.7, back: 8.5, thickness: 0.05 },
  { y: 2.04, z: 1.5, front: 7.84, back: 8.32, thickness: 0.04 },
  { y: 2.04, z: 1.6, front: 7.99, back: 8.12, thickness: 0.025 },
]
const fin: Station[] = [
  { y: 1.54, z: 0, front: 8.2, back: 8.65, thickness: 0.05 },
  { y: 1.7, z: 0, front: 7.5, back: 9.02, thickness: 0.1 },
  { y: 1.98, z: 0, front: 7.1, back: 9.12, thickness: 0.12 },
  { y: 2.2, z: 0, front: 7.7, back: 9.1, thickness: 0.1 },
  { y: 2.55, z: 0, front: 7.84, back: 9.04, thickness: 0.07 },
  { y: 2.82, z: 0, front: 8, back: 8.88, thickness: 0.05 },
  { y: 2.98, z: 0, front: 8.17, back: 8.67, thickness: 0.035 },
  { y: 3.06, z: 0, front: 8.36, back: 8.46, thickness: 0.02 },
]

export const spitfireMk5b = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[0.65, 2.7, 6.4].map((x) => bodySeam({ sections: fuselage }, x)),
        ...[4.1, 4.75].map((x) => bodySeam({ sections: canopy }, x)),
        ...wingSeams(fin, [[1.2, 0.68], [6, 0.4]]),
      ],
    },
    propeller(0.48, 1.84, 1.64, 3, 'up'),
    tailWheel(7.95, 1.1, [7.85, 1.5, 0]),
    ...both((side) => ({
      skin: [
        ...[wing, tailplane].map((stations) => wingGeometry(stations, side)),
      ],
      dark: [
        // Вихлопні патрубки.
        rod([1.1, 2.02, side * 0.305], [2.5, 2.02, side * 0.355], 0.04),
        // Радіатор під крилом.
        bodyGeometry({ sections: radiator, shape: 5, z: side * 1.65 }),
      ],
      seams: [
        ...wingSeams(wing, [[1, 0.76], [6, 0.74]], side),
        ...wingSeams(wing, [[1, 0.23], [5, 0.2]], side),
        ...wingSeams(tailplane, [[0.1, 0.66], [3, 0.6]], side),
      ],
    })),
    ...both((side) => gear(2.5, 0.3, side * 0.86, 0.17, [2.6, 1.4, side * 0.5])),
  )

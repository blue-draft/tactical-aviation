import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, rod, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/mig-21bis.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0.42, 0.43, 2.35, 1.51],
  [1.2, 0.51, 2.45, 1.4],
  [2.4, 0.58, 2.55, 1.29],
  [4.6, 0.64, 2.62, 1.23],
  [7.4, 0.66, 2.62, 1.23],
  [9.6, 0.6, 2.57, 1.28],
  [12, 0.49, 2.44, 1.42],
]
const cone: Section[] = [
  [0, 0.01, 1.94, 1.92],
  [0.6, 0.3, 2.23, 1.63],
]
const spine: Section[] = [
  [4.4, 0.24, 2.9, 2.3],
  [5.4, 0.23, 2.94, 2.3],
  [7.4, 0.2, 2.91, 2.3],
  [9.6, 0.15, 2.76, 2.3],
  [12, 0.06, 2.5, 2.3],
]
const canopy: Section[] = [
  [3.1, 0.03, 2.62, 2.54],
  [3.5, 0.25, 2.87, 2.4],
  [4.1, 0.36, 3.03, 2.4],
  [4.7, 0.31, 3.03, 2.5],
  [5.4, 0.1, 2.93, 2.7],
]
const wing: Station[] = [
  { y: 1.86, z: 0.4, front: 5, back: 10.4, thickness: 0.24 },
  { y: 1.81, z: 3.4, front: 9.65, back: 10.45, thickness: 0.05 },
  { y: 1.8, z: 3.577, front: 9.95, back: 10.35, thickness: 0.03 },
]
const tailplane: Station[] = [
  { y: 1.95, z: 0.3, front: 10.85, back: 12.45, thickness: 0.1 },
  { y: 1.95, z: 1.75, front: 12.97, back: 14.1, thickness: 0.05 },
  { y: 1.95, z: 1.87, front: 13.15, back: 14.05, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.5, z: 0, front: 8.6, back: 12.3, thickness: 0.2 },
  { y: 2.86, z: 0, front: 9.6, back: 12.65, thickness: 0.17 },
  { y: 3.98, z: 0, front: 12.25, back: 13.62, thickness: 0.07 },
  { y: 4.125, z: 0, front: 12.75, back: 13.65, thickness: 0.04 },
]
const ventral: Station[] = [
  { y: 1.4, z: 0, front: 9, back: 11.75, thickness: 0.07 },
  { y: 1.3, z: 0, front: 9.3, back: 11.68, thickness: 0.07 },
  { y: 0.86, z: 0, front: 10.2, back: 11.4, thickness: 0.04 },
]

export const mig21bis = () =>
  assemble(
    {
      skin: [
        bodyGeometry({ sections: fuselage }),
        bodyGeometry({ sections: spine }),
        wingGeometry(fin),
        wingGeometry(ventral),
      ],
      dark: [bodyGeometry({ sections: cone })],
      black: [bodyGeometry({ sections: [[0.41, 0.37, 2.29, 1.57], [0.9, 0.37, 2.29, 1.57]] })],
      glass: [bodyGeometry({ sections: canopy })],
      strut: [rod([-0.95, 2.42, 0.1], [0.6, 2.36, 0.1], 0.02)],
      seams: [
        ...[2.4, 7.2, 9.6].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 3.75),
        ...wingSeams(fin, [[1.1, 1], [1.1, 0.83], [2, 0.5]]),
      ],
    },
    nozzle([[11.9, 0.46, 2.4, 1.46], [12.2, 0.43, 2.36, 1.5], [12.55, 0.37, 2.3, 1.56]]),
    gear(3, 0.25, 0, 0.17, [3.1, 1.4, 0.12]),
    ...both((side) => ({
      skin: [wing, tailplane].map((stations) => wingGeometry(stations, side)),
      seams: [
        ...wingSeams(wing, [[0.08, 0.87], [0.92, 0.2]], side),
        ...wingSeams(wing, [[0.5, 0.75], [0.5, 1]], side),
      ],
    })),
    ...both((side) => gear(7.75, 0.4, side * 1.39, 0.21, [7.5, 1.8, side * 0.95])),
  )

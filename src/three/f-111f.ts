import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/f-111f.tsx`. Перерізи між видами приблизні. Крило розкладене. */
const fuselage: Section[] = [
  [0, 0.02, 2.02, 1.98, 2],
  [1.2, 0.38, 2.3, 1.72, 2],
  [2.6, 0.64, 2.48, 1.46, 2],
  [4.6, 0.84, 2.72, 1.28, 2.2],
  [7, 0.88, 2.98, 1.22, 2.4],
  [9.5, 0.85, 3.1, 1.22, 2.4],
  [12, 0.75, 3.12, 1.24, 2.2],
  [15, 0.6, 3.04, 1.35, 2],
  [18.6, 0.35, 2.84, 1.9, 2],
  [20.4, 0.18, 2.72, 2.4, 2],
  [20.9, 0.04, 2.55, 2.47, 2],
]
const middle: Section[] = [
  [9.6, 0.85, 2.6, 1.25, 3],
  [12, 1.22, 2.74, 1.21, 3.5],
  [16, 1.35, 2.66, 1.3, 3],
  [18.7, 1.3, 2.47, 1.45, 2.8],
]
const intake: Section[] = [
  [9.2, 0.58, 2.62, 1.27, 2.3],
  [11.4, 0.62, 2.72, 1.2, 2.3],
  [14, 0.48, 2.66, 1.26, 2.3],
  [17, 0.2, 2.3, 1.6, 2],
]
const canopy: Section[] = [
  [4.5, 0.05, 2.7, 2.6],
  [5, 0.5, 2.95, 2.5],
  [5.8, 0.68, 3.2, 2.55],
  [6.8, 0.62, 3.25, 2.7],
  [7.6, 0.34, 3.18, 2.85],
  [8.2, 0.04, 3.08, 2.98],
]
const glove: Station[] = [
  { y: 2.72, z: 0.5, front: 7.1, back: 17, thickness: 0.36 },
  { y: 2.72, z: 0.7, front: 7.4, back: 17, thickness: 0.36 },
  { y: 2.72, z: 1.4, front: 8.43, back: 16.9, thickness: 0.34 },
  { y: 2.71, z: 1.66, front: 8.8, back: 14.6, thickness: 0.32 },
  { y: 2.7, z: 2.2, front: 9.6, back: 13, thickness: 0.26 },
  { y: 2.7, z: 2.32, front: 10.5, back: 12, thickness: 0.05 },
]
const wing: Station[] = [
  { y: 2.69, z: 1.6, front: 9.67, back: 13.5, thickness: 0.3 },
  { y: 2.69, z: 2.3, front: 9.9, back: 13.53, thickness: 0.29 },
  { y: 2.66, z: 9.4, front: 12.2, back: 13.8, thickness: 0.09 },
  { y: 2.66, z: 9.6, front: 12.6, back: 13.7, thickness: 0.05 },
]
const tailplane: Station[] = [
  { y: 2.16, z: 1, front: 15.2, back: 20.7, thickness: 0.18 },
  { y: 2.15, z: 1.5, front: 16, back: 20.95, thickness: 0.17 },
  { y: 2.13, z: 4.3, front: 20.6, back: 22.4, thickness: 0.06 },
  { y: 2.13, z: 4.48, front: 20.9, back: 22.2, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.7, z: 0, front: 13.6, back: 20.3, thickness: 0.26 },
  { y: 2.96, z: 0, front: 14.1, back: 20.35, thickness: 0.25 },
  { y: 3.2, z: 0, front: 15.6, back: 20.4, thickness: 0.22 },
  { y: 5.05, z: 0, front: 19.1, back: 20.72, thickness: 0.08 },
  { y: 5.22, z: 0, front: 19.7, back: 20.75, thickness: 0.05 },
]
const ventral: Station[] = [
  { y: 1.5, z: 1, front: 15, back: 18.55, thickness: 0.07 },
  { y: 1.35, z: 1.04, front: 15.35, back: 18.45, thickness: 0.07 },
  { y: 1, z: 1.15, front: 16.4, back: 18.2, thickness: 0.04 },
]

export const f111F = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), bodyGeometry({ sections: middle }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[2.4, 4.4, 9].map((x) => bodySeam({ sections: fuselage }, x)),
        ...[5.55, 6.8].map((x) => bodySeam({ sections: canopy }, x)),
        ...wingSeams(fin, [[1.1, 0.83], [2.55, 0.58], [2.55, 1]]),
      ],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: intake, rake: 0.1, z: side * 1.24 }),
        ...[glove, wing, tailplane, ventral].map((stations) => wingGeometry(stations, side)),
      ],
      black: [bodyGeometry({ sections: [[9.19, 0.49, 2.53, 1.36], [10, 0.49, 2.53, 1.36]], shape: 2.3, rake: 0.09, z: side * 1.24 })],
      seams: [
        ...wingSeams(wing, [[1.1, 0.13], [2, 0.23]], side),
        ...wingSeams(wing, [[1.1, 0.8], [2, 0.7]], side),
        ...wingSeams(wing, [[1.5, 0.75], [1.5, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[18.6, 0.57, 2.48, 1.44], [19.4, 0.53, 2.42, 1.52], [20.2, 0.44, 2.34, 1.62]], side * 0.76)),
    ...both((side) => gear(5.4, 0.36, side * 0.18, 0.2, [5.5, 1.5, 0])),
    ...both((side) => gear(12.8, 0.58, side * 1.6, 0.44, [12.7, 1.5, side * 0.9])),
  )

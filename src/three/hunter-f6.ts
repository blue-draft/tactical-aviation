import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими розмірами, що й власна схема в `drawings/hunter-f6.tsx`. Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.02, 1.72, 1.68],
  [0.5, 0.2, 1.89, 1.5],
  [1.4, 0.42, 2.1, 1.28],
  [2.6, 0.6, 2.32, 1.08],
  [4.8, 0.7, 2.54, 1.01],
  [8, 0.7, 2.56, 1.02],
  [10.4, 0.6, 2.42, 1.2],
  [13.4, 0.36, 2.14, 1.66],
]
const canopy: Section[] = [
  [2.3, 0.03, 2.3, 2.22],
  [2.8, 0.29, 2.7, 2.2],
  [3.4, 0.4, 2.9, 2.25],
  [4, 0.37, 2.92, 2.35],
  [4.6, 0.22, 2.79, 2.45],
  [5.2, 0.03, 2.57, 2.49],
]
const wing: Station[] = [
  { y: 1.85, z: 0.5, front: 4.85, back: 9.2, thickness: 0.46 },
  { y: 1.84, z: 1.5, front: 5.3, back: 9.42, thickness: 0.34 },
  { y: 1.79, z: 3.4, front: 7.6, back: 9.87, thickness: 0.2 },
  { y: 1.79, z: 3.54, front: 7.5, back: 9.9, thickness: 0.2 },
  { y: 1.75, z: 4.8, front: 8.89, back: 10.2, thickness: 0.1 },
  { y: 1.745, z: 5, front: 9.15, back: 10.15, thickness: 0.07 },
  { y: 1.74, z: 5.13, front: 9.5, back: 10, thickness: 0.04 },
]
const slot: Station[] = [
  { y: 1.85, z: 0.72, front: 4.92, back: 5.35, thickness: 0.26 },
  { y: 1.84, z: 1.36, front: 5.21, back: 5.6, thickness: 0.16 },
]
const tailplane: Station[] = [
  { y: 2.46, z: 0, front: 10.96, back: 12.78, thickness: 0.14 },
  { y: 2.52, z: 1.5, front: 12.24, back: 13.3, thickness: 0.06 },
  { y: 2.52, z: 1.7, front: 12.4, back: 13.25, thickness: 0.05 },
  { y: 2.52, z: 1.8, front: 12.6, back: 13.05, thickness: 0.03 },
]
const fin: Station[] = [
  { y: 2.25, z: 0, front: 8.3, back: 13.13, thickness: 0.2 },
  { y: 2.46, z: 0, front: 9.2, back: 13.18, thickness: 0.19 },
  { y: 2.62, z: 0, front: 10.6, back: 13.22, thickness: 0.18 },
  { y: 3.4, z: 0, front: 11.39, back: 13.4, thickness: 0.12 },
  { y: 4.01, z: 0, front: 12, back: 12.9, thickness: 0.04 },
]

export const hunterF6 = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage }), wingGeometry(fin)],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [
        ...[0.9, 3.9, 6.6, 9.4, 11.6].map((x) => bodySeam({ sections: fuselage }, x)),
        bodySeam({ sections: canopy }, 3.15),
        ...wingSeams(fin, [[2, 0.72], [3.9, 0.66]]),
      ],
    },
    nozzle([[13.1, 0.33, 2.1, 1.69], [13.6, 0.31, 2.08, 1.71], [13.98, 0.27, 2.05, 1.74]]),
    gear(2.8, 0.28, 0, 0.18, [2.8, 1.2, 0.12]),
    ...both((side) => ({
      skin: [wing, tailplane].map((stations) => wingGeometry(stations, side)),
      // Щілина повітрозабірника в корені крила.
      black: [wingGeometry(slot, side)],
      seams: [
        ...wingSeams(wing, [[1, 0.81], [4, 0.6]], side),
        ...wingSeams(wing, [[2.5, 0.72], [2.5, 1]], side),
        ...wingSeams(tailplane, [[0.05, 0.7], [1, 0.62]], side),
      ],
    })),
    ...both((side) => gear(7.6, 0.38, side * 2.2, 0.22, [7.5, 1.75, side * 1.95])),
  )

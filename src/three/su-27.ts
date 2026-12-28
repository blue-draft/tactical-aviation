import { assemble, both, gear, nozzle } from './assemble'
import { bodyGeometry, bodySeam, wingGeometry, wingSeams, type Section, type Station } from './build'

/** За тими самими контурами, що й креслення в `drawings/su-27.tsx` (Malyszkz, суспільне надбання). Перерізи між видами приблизні. */
const fuselage: Section[] = [
  [0, 0.01, 2.02, 2],
  [0.53, 0.24, 2.41, 1.82],
  [1.25, 0.46, 2.72, 1.71],
  [2.26, 0.617, 2.93, 1.63],
  [3.22, 0.66, 3.09, 1.6],
  [4.6, 0.7, 3.32, 1.64],
  [6.15, 0.72, 3.66, 1.74],
  [7.6, 0.7, 3.72, 1.86],
  [8.6, 0.65, 3.56, 1.92],
  [10.3, 0.55, 3.3, 1.95],
  [12.43, 0.42, 3.03, 1.95],
  [15.22, 0.36, 2.62, 1.9],
  [18.5, 0.33, 2.54, 1.8],
  [20.1, 0.26, 2.33, 1.73],
  [21.5, 0.12, 2.1, 1.9],
  [21.9, 0.03, 2.03, 1.98],
]
const engine: Section[] = [
  [8.8, 0.5, 2.1, 0.95],
  [12.4, 0.56, 2.3, 0.79],
  [14.5, 0.56, 2.4, 0.9],
  [16.3, 0.55, 2.4, 1.04],
  [18.9, 0.52, 2.36, 1.24],
]
const canopy: Section[] = [
  [3.99, 0.02, 3.26, 3.2],
  [4.6, 0.31, 3.6, 3.05],
  [5.3, 0.46, 3.87, 3.1],
  [6.1, 0.5, 4, 3.2],
  [6.9, 0.36, 3.93, 3.4],
  [7.45, 0.06, 3.78, 3.6],
]
const rail: Section[] = [
  [14.04, 0.01, 1.93, 1.91],
  [14.3, 0.09, 2.01, 1.83],
  [17.35, 0.09, 2.01, 1.83],
]
const wing: Station[] = [
  { y: 2.25, z: 0.5, front: 2.9, back: 15.7, thickness: 0.36 },
  { y: 2.25, z: 0.8, front: 5.22, back: 15.72, thickness: 0.36 },
  { y: 2.22, z: 1.09, front: 7.2, back: 15.75, thickness: 0.36 },
  { y: 2.2, z: 1.55, front: 8.82, back: 15.8, thickness: 0.34 },
  { y: 2.15, z: 2.14, front: 10.39, back: 15.85, thickness: 0.3 },
  { y: 1.92, z: 7.2, front: 14.98, back: 17.25, thickness: 0.08 },
]
const shelf: Station[] = [
  { y: 2.1, z: 1.5, front: 13.5, back: 20.1, thickness: 0.4 },
  { y: 2.1, z: 2.2, front: 14.8, back: 19.6, thickness: 0.24 },
]
const tailplane: Station[] = [
  { y: 1.95, z: 2.1, front: 16.8, back: 20.16, thickness: 0.16 },
  { y: 1.9, z: 4.24, front: 19.18, back: 20.46, thickness: 0.06 },
  { y: 1.89, z: 4.71, front: 19.72, back: 19.86, thickness: 0.02 },
]
const fin: Station[] = [
  { y: 2.1, z: 2.3, front: 15, back: 18.44, thickness: 0.26 },
  { y: 2.78, z: 2.3, front: 15.34, back: 18.45, thickness: 0.2 },
  { y: 4.79, z: 2.3, front: 16.84, back: 18.56, thickness: 0.11 },
  { y: 5.47, z: 2.3, front: 17.38, back: 18.6, thickness: 0.07 },
  { y: 5.92, z: 2.3, front: 17.73, back: 17.9, thickness: 0.03 },
]
const ventral: Station[] = [
  { y: 1.9, z: 2.05, front: 15.8, back: 17.75, thickness: 0.08 },
  { y: 0.98, z: 2.12, front: 16.3, back: 17.57, thickness: 0.05 },
  { y: 0.76, z: 2.14, front: 16.43, back: 16.6, thickness: 0.03 },
]

export const su27 = () =>
  assemble(
    {
      skin: [bodyGeometry({ sections: fuselage })],
      glass: [bodyGeometry({ sections: canopy })],
      seams: [...[2.9, 9.8, 18.5].map((x) => bodySeam({ sections: fuselage }, x)), bodySeam({ sections: canopy }, 4.85)],
    },
    ...both((side) => ({
      skin: [
        bodyGeometry({ sections: engine, shape: 3.5, rake: 1.46, z: side * 1.22 }),
        bodyGeometry({ sections: rail, z: side * 7.26 }),
        ...[wing, shelf, tailplane, fin, ventral].map((stations) => wingGeometry(stations, side)),
      ],
      black: [
        bodyGeometry({ sections: [[8.87, 0.42, 2.02, 1.03], [11, 0.42, 2.02, 1.03]], shape: 3.5, rake: 1.25, z: side * 1.22 }),
      ],
      seams: [
        ...wingSeams(wing, [[4, 0.12], [5, 0.2]], side),
        ...wingSeams(wing, [[4, 0.78], [4.6, 0.74], [4.6, 1]], side),
        ...wingSeams(fin, [[1.1, 1], [1.1, 0.7], [3, 0.68], [3, 1]], side),
      ],
    })),
    ...both((side) => nozzle([[18.85, 0.52, 2.38, 1.3], [19.5, 0.48, 2.34, 1.38], [20.12, 0.41, 2.28, 1.45]], side * 1.2)),
    gear(7.69, 0.344, 0, 0.24, [7.69, 1.8, 0.16]),
    ...both((side) => gear(13.48, 0.506, side * 2.16, 0.32, [13.3, 1.9, side * 1.85])),
  )

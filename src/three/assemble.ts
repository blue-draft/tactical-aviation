import * as THREE from 'three'
import { bodyGeometry, rod, wheel, wingGeometry, type Section } from './build'

type Part = 'skin' | 'glass' | 'dark' | 'black' | 'tyre' | 'strut'

/** Деталі за матеріалом; `seams` це лінії стиків на поверхні. */
export type Parts = Partial<Record<Part | 'seams', THREE.BufferGeometry[]>>

const paint = (color: string, roughness: number, metalness: number) => () =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness })

const materials: Record<Part, () => THREE.Material> = {
  skin: paint('#8e95a0', 0.55, 0.15),
  glass: () =>
    new THREE.MeshPhysicalMaterial({ color: '#c79a45', roughness: 0.12, metalness: 0.25, clearcoat: 1 }),
  dark: paint('#3d4148', 0.45, 0.5),
  black: paint('#0b0c0e', 1, 0),
  tyre: paint('#17191c', 0.9, 0),
  strut: paint('#c3c7cd', 0.4, 0.4),
}

/** Складає модель із груп деталей. */
export function assemble(...groups: Parts[]): THREE.Group {
  const model = new THREE.Group()
  for (const part of Object.keys(materials) as Part[]) {
    const material = materials[part]()
    for (const geometry of groups.flatMap((g) => g[part] ?? [])) model.add(new THREE.Mesh(geometry, material))
  }
  const seam = new THREE.LineBasicMaterial({ color: '#5a606a' })
  for (const geometry of groups.flatMap((g) => g.seams ?? [])) model.add(new THREE.Line(geometry, seam))
  return model
}

/** Парні деталі: праворуч і ліворуч від осі. */
export const both = (parts: (side: 1 | -1) => Parts): Parts[] => [parts(1), parts(-1)]

/** Колесо на землі з диском і стійкою до точки `from`. */
export function gear(x: number, radius: number, z: number, width: number, from: [number, number, number]): Parts {
  const inner = z - Math.sign(z - from[2]) * (width / 2)
  return {
    tyre: [wheel([x, radius, z], radius, width)],
    strut: [wheel([x, radius, z], radius * 0.46, width + 0.02), rod(from, [x, radius, inner], radius * 0.15)],
  }
}

/** Хвостове колесо, яке не торкається землі, коли літак стоїть рівно. */
export const tailWheel = (x: number, y: number, from: [number, number, number]): Parts => ({
  tyre: [wheel([x, y, 0], 0.13, 0.09)],
  strut: [wheel([x, y, 0], 0.06, 0.11), rod(from, [x, y, 0], 0.03)],
})

/** Гвинт із центром на осі літака; перша лопать дивиться вгору або вниз. */
export function propeller(x: number, y: number, radius: number, count: number, first: 'up' | 'down'): Parts {
  const blade = ([
    [0.05, 0.13, 0.08],
    [0.3, 0.2, 0.05],
    [0.55, 0.25, 0.035],
    [0.82, 0.21, 0.025],
    [0.96, 0.12, 0.02],
    [1, 0.03, 0.01],
  ] as const).map(([share, width, thickness]) => ({
    y: 0,
    z: share * radius,
    front: -width / 2,
    back: width / 2,
    thickness,
  }))
  const start = first === 'up' ? -Math.PI / 2 : Math.PI / 2
  return {
    dark: Array.from({ length: count }, (_, i) =>
      wingGeometry(blade)
        .rotateZ(Math.PI / 3)
        .rotateX(start + (i * 2 * Math.PI) / count)
        .translate(x, y, 0),
    ),
  }
}

/** Сопло з темною вставкою замість порожнини. */
export function nozzle(sections: Section[], z = 0): Parts {
  const [x, halfWidth, top, bottom, shape = 2] = sections[sections.length - 1]!
  const rim = halfWidth * 0.14
  const hole = (at: number): Section => [at, halfWidth - rim, top - rim, bottom + rim, shape]
  return {
    dark: [bodyGeometry({ sections, z })],
    black: [bodyGeometry({ sections: [hole(x - 0.2), hole(x + 0.01)], z })],
  }
}

import * as THREE from 'three'
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js'

/** Усе в метрах: x від носа назад, y вгору від землі, z від осі літака до кінця крила. */
type Point = [x: number, y: number, z: number]

/** Переріз фюзеляжу: півширина, верх і низ; форма, якщо вона змінюється вздовж фюзеляжу. */
export type Section = [x: number, halfWidth: number, top: number, bottom: number, shape?: number]

export interface Body {
  sections: Section[]
  /** Показник перерізу: 2 це еліпс, більше число дає кутастішу форму. */
  shape?: number
  /** На скільки низ переднього краю зсунуто назад відносно верху. */
  rake?: number
  /** Відступ від осі для парних деталей. */
  z?: number
}

/** Профіль крила в одному місці розмаху: передній і задній край та товщина. */
export interface Station {
  y: number
  z: number
  front: number
  back: number
  thickness: number
}

const at = <T>(list: readonly T[], index: number) => list[index] as T
const last = <T>(list: readonly T[]) => at(list, list.length - 1)

const AROUND = 40
const ALONG = 6
const CHORD = 14

/** Плавно з’єднує точки без зайвих хвиль (монотонний кубічний сплайн). */
export function smooth(xs: number[], ys: number[], x: number): number {
  const slope = (i: number) => (at(ys, i + 1) - at(ys, i)) / (at(xs, i + 1) - at(xs, i))
  const tangent = (i: number) => {
    if (i === 0) return slope(0)
    if (i === xs.length - 1) return slope(i - 1)
    const [a, b] = [slope(i - 1), slope(i)]
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b)
  }
  let i = 0
  while (i < xs.length - 2 && x > at(xs, i + 1)) i++
  const h = at(xs, i + 1) - at(xs, i)
  const t = (x - at(xs, i)) / h
  return (
    (2 * t ** 3 - 3 * t ** 2 + 1) * at(ys, i) +
    (t ** 3 - 2 * t ** 2 + t) * h * tangent(i) +
    (3 * t ** 2 - 2 * t ** 3) * at(ys, i + 1) +
    (t ** 3 - t ** 2) * h * tangent(i + 1)
  )
}

function sectionAt(sections: Section[], x: number): Section {
  const xs = sections.map((s) => s[0])
  const value = (k: 1 | 2 | 3) => smooth(xs, sections.map((s) => s[k]), x)
  const shapes = sections.map((s) => s[4])
  const shape = shapes.every((v) => v !== undefined) ? smooth(xs, shapes, x) : undefined
  return [x, value(1), value(2), value(3), shape]
}

function refine(sections: Section[]): Section[] {
  const xs = sections.map((s) => s[0])
  return sections.flatMap((s, i) => {
    if (i === sections.length - 1) return [s]
    const step = (at(xs, i + 1) - s[0]) / ALONG
    return Array.from({ length: ALONG }, (_, k) => sectionAt(sections, s[0] + k * step))
  })
}

/** Складає сітку з рядів точок однакової довжини; кінці закриває, якщо треба. */
function skin(rows: Point[][], caps: boolean, crease: number): THREE.BufferGeometry {
  const position: number[] = []
  const quad = (a: Point, b: Point, c: Point, d: Point) => position.push(...a, ...b, ...c, ...a, ...c, ...d)
  rows.slice(1).forEach((next, r) => {
    const row = at(rows, r)
    row.forEach((point, i) => {
      const j = (i + 1) % row.length
      quad(point, at(next, i), at(next, j), at(row, j))
    })
  })
  if (caps) {
    const [start, end] = [at(rows, 0), last(rows)]
    for (let i = 1; i < start.length - 1; i++) {
      position.push(...at(start, 0), ...at(start, i), ...at(start, i + 1))
      position.push(...at(end, 0), ...at(end, i + 1), ...at(end, i))
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  return toCreasedNormals(geometry, crease)
}

function ring({ sections, shape = 2, rake = 0, z = 0 }: Body, [x, halfWidth, top, bottom, own = shape]: Section): Point[] {
  const [start, end] = [at(sections, 0)[0], last(sections)[0]]
  const bend = (v: number) => Math.sign(v) * Math.abs(v) ** (2 / own)
  return Array.from({ length: AROUND }, (_, i) => {
    const angle = (i / AROUND) * Math.PI * 2
    const y = (top + bottom) / 2 + (bend(Math.sin(angle)) * (top - bottom)) / 2
    const lean = rake * ((top - y) / (top - bottom)) * ((end - x) / (end - start))
    return [x + lean, y, z + bend(Math.cos(angle)) * halfWidth]
  })
}

export const bodyGeometry = (body: Body) =>
  skin(refine(body.sections).map((section) => ring(body, section)), true, 0.9)

const line = (points: Point[]) =>
  new THREE.BufferGeometry().setFromPoints(points.map((p) => new THREE.Vector3(...p)))

/** На скільки лінії стиків підняті над поверхнею. */
const LIFT = 0.006

/** Лінія стику навколо фюзеляжу. */
export function bodySeam(body: Body, x: number) {
  const [, halfWidth, top, bottom, shape] = sectionAt(body.sections, x)
  const points = ring(body, [x, halfWidth + LIFT, top + LIFT, bottom - LIFT, shape])
  return line([...points, at(points, 0)])
}

/** Половина товщини симетричного профілю NACA, де найтовще місце дорівнює 1. */
const naca = (t: number) =>
  10 * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t ** 2 + 0.2843 * t ** 3 - 0.1036 * t ** 4)

/** Точка на верхній або нижній поверхні: `t` це частка хорди від переднього краю. */
function onWing(stations: Station[], s: Station, t: number, up: 1 | -1, side: 1 | -1, lift = 0): Point {
  const [a, b] = [at(stations, 0), last(stations)]
  const [dy, dz] = [b.y - a.y, b.z - a.z]
  const half = up * ((naca(t) * s.thickness) / 2 + lift)
  const length = Math.hypot(dy, dz)
  return [s.front + t * (s.back - s.front), s.y + (half * dz) / length, side * (s.z - (half * dy) / length)]
}

export function wingGeometry(stations: Station[], side: 1 | -1 = 1) {
  const ts = Array.from({ length: CHORD + 1 }, (_, k) => (1 - Math.cos((k / CHORD) * Math.PI)) / 2)
  const rows = stations.map((s) => {
    const row = [
      ...ts.map((t) => onWing(stations, s, t, 1, side)),
      ...ts.slice(1, -1).reverse().map((t) => onWing(stations, s, t, -1, side)),
    ]
    return side === 1 ? row : row.reverse()
  })
  return skin(rows, true, 0.7)
}

/** Лінія стику на крилі чи кілі: точки [місце між профілями, частка хорди], з обох боків. */
export function wingSeams(stations: Station[], path: [place: number, t: number][], side: 1 | -1 = 1) {
  const between = (place: number): Station => {
    const i = Math.min(Math.floor(place), stations.length - 2)
    const [a, b, k] = [at(stations, i), at(stations, i + 1), place - i]
    const mix = (key: keyof Station) => a[key] + (b[key] - a[key]) * k
    return { y: mix('y'), z: mix('z'), front: mix('front'), back: mix('back'), thickness: mix('thickness') }
  }
  const steps = path.slice(1).flatMap(([place, t], i) => {
    const [fromPlace, fromT] = at(path, i)
    const along = (p: number, share: number) => {
      const s = between(p)
      return s.front + share * (s.back - s.front)
    }
    const [fromX, toX] = [along(fromPlace, fromT), along(place, t)]
    // Лінія пряма на самому крилі, а не в частках хорди.
    return Array.from({ length: 17 }, (_, k): [number, number] => {
      const p = fromPlace + ((place - fromPlace) * k) / 16
      const s = between(p)
      const x = fromX + ((toX - fromX) * k) / 16
      return [p, Math.min(1, Math.max(0, (x - s.front) / (s.back - s.front)))]
    })
  })
  return ([1, -1] as const).map((up) =>
    line(steps.map(([place, t]) => onWing(stations, between(place), t, up, side, LIFT))),
  )
}

/** Стрижень між двома точками: стійки шасі, штанга на носі. */
export function rod(from: Point, to: Point, radius: number) {
  const [a, b] = [new THREE.Vector3(...from), new THREE.Vector3(...to)]
  const geometry = new THREE.CylinderGeometry(radius, radius, a.distanceTo(b), 12)
  const turn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize())
  return geometry.applyQuaternion(turn).translate(...a.add(b).multiplyScalar(0.5).toArray())
}

/** Колесо із заокругленим краєм, вісь уздовж z. */
export function wheel([x, y, z]: Point, radius: number, width: number) {
  const [w, r] = [width / 2, width / 4]
  const outline: [number, number][] = [[0, -w], [radius - r, -w], [radius, -w + r], [radius, w - r], [radius - r, w], [0, w]]
  return new THREE.LatheGeometry(outline.map(([a, b]) => new THREE.Vector2(a, b)), 32)
    .rotateX(Math.PI / 2)
    .translate(x, y, z)
}

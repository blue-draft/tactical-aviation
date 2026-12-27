import type { ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

/** Лише для тестів: габарити креслення без урахування товщини ліній. */
export interface Bounds {
  minX: number
  maxX: number
  minY: number
  maxY: number
}

type Point = [number, number]

/** Крайні точки квадратичної кривої Безьє по одній осі. */
function curve(a: number, b: number, c: number): number[] {
  const t = (a - b) / (a - 2 * b + c)
  return t > 0 && t < 1 ? [a, c, (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t ** 2 * c] : [a, c]
}

function pathPoints(d: string): Point[] {
  const points: Point[] = []
  let [x, y] = [0, 0]
  for (const [, command, args] of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
    const n = (args!.match(/-?(?:\d+\.?\d*|\.\d+)/g) ?? []).map(Number)
    const size = { M: 2, L: 2, H: 1, V: 1, Q: 4, Z: 0 }[command!]
    if (size === undefined) throw new Error(`Невідома команда ${command} у «${d}»`)
    if (size === 0 ? n.length > 0 : n.length === 0 || n.length % size) throw new Error(`Зайві або пропущені числа в «${d}»`)
    for (let i = 0; i < n.length; i += size) {
      if (command === 'H') x = n[i]!
      else if (command === 'V') y = n[i]!
      else if (command === 'Q') {
        const [bx, by, cx, cy] = n.slice(i, i + 4) as [number, number, number, number]
        const xs = curve(x, bx, cx)
        const ys = curve(y, by, cy)
        points.push(...xs.map((px): Point => [px, y]), ...ys.map((py): Point => [x, py]))
        ;[x, y] = [cx, cy]
      } else [x, y] = [n[i]!, n[i + 1]!]
      points.push([x, y])
    }
  }
  return points
}

/** Межі всіх елементів, чий клас підходить під `include`. */
export function bounds(content: ReactNode, include: (className: string) => boolean): Bounds {
  const result: Bounds = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity }
  /** Масштаб і зсув по кожній осі; поворотів у кресленнях немає. */
  const stack = [{ sx: 1, sy: 1, dx: 0, dy: 0 }]

  for (const [, close, tag, rest] of renderToStaticMarkup(content).matchAll(/<(\/?)(\w+)([^>]*)>/g)) {
    const attribute = (name: string) => rest!.match(new RegExp(` ${name}="([^"]*)"`))?.[1]
    if (tag === 'g') {
      if (close) {
        stack.pop()
        continue
      }
      let { sx, sy, dx, dy } = stack.at(-1)!
      for (const [, kind, a, b] of (attribute('transform') ?? '').matchAll(/(\w+)\((\S+) ([^)]+)\)/g)) {
        if (kind === 'scale') {
          sx *= Number(a)
          sy *= Number(b)
        } else if (kind === 'translate') {
          dx += sx * Number(a)
          dy += sy * Number(b)
        } else throw new Error(`Невідоме перетворення ${kind}`)
      }
      stack.push({ sx, sy, dx, dy })
      continue
    }
    if (close || !include(attribute('class') ?? '')) continue

    const value = (name: string) => Number(attribute(name) ?? 0)
    let points: Point[]
    if (tag === 'path') points = pathPoints(attribute('d')!)
    else if (tag === 'circle' || tag === 'ellipse') {
      const rx = value(tag === 'circle' ? 'r' : 'rx')
      const ry = value(tag === 'circle' ? 'r' : 'ry')
      points = [
        [value('cx') - rx, value('cy') - ry],
        [value('cx') + rx, value('cy') + ry],
      ]
    } else throw new Error(`Невідомий елемент ${tag}`)

    const { sx, sy, dx, dy } = stack.at(-1)!
    for (const [x, y] of points) {
      result.minX = Math.min(result.minX, x * sx + dx)
      result.maxX = Math.max(result.maxX, x * sx + dx)
      result.minY = Math.min(result.minY, y * sy + dy)
      result.maxY = Math.max(result.maxY, y * sy + dy)
    }
  }
  return result
}

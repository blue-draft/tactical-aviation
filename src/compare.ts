import type { Aircraft } from './data/schema'
import { facts, formatNumber } from './facts'
import { messages, type FactKey, type Lang } from './messages'

export const MAX_COMPARED = 4

/** Числові поля, для яких рахуємо різницю, та їхні одиниці. */
const measured = {
  length: 'm',
  lengthWithProbe: 'm',
  span: 'm',
  spanSwept: 'm',
  height: 'm',
  wingArea: 'm2',
  emptyMass: 'kg',
  maxTakeoffMass: 'kg',
  maxSpeed: 'kmh',
} as const

const isMeasured = (key: FactKey): key is keyof typeof measured => key in measured

/** Різниця з першим літаком: «+0,83 м (+16 %)». */
function difference(plane: Aircraft, base: Aircraft, key: FactKey, lang: Lang) {
  if (plane === base || !isMeasured(key)) return
  const [value, reference] = [plane[key], base[key]]
  if (value === undefined || reference === undefined) return
  const t = messages[lang]
  const delta = Math.round((value - reference) * 100) / 100
  if (delta === 0) return t.same
  const signed = (n: number) => (n > 0 ? '+' : n < 0 ? '−' : '') + formatNumber(Math.abs(n), lang)
  const approximate = plane.approximate.includes(key) || base.approximate.includes(key) ? '≈' : ''
  const percent = signed(Math.round((delta / reference) * 100))
  return `${approximate}${signed(delta)} ${t.units[measured[key]]} (${percent}${t.percent})`
}

export interface CompareRow {
  key: FactKey
  cells: { value: string; difference?: string }[]
}

/** Рядки порівняння: усі поля, які є хоча б в одного літака. */
export function compareRows(planes: Aircraft[], lang: Lang): CompareRow[] {
  const columns = planes.map((a) => new Map(facts(a, lang).map(({ key, value }) => [key, value])))
  return (Object.keys(messages[lang].facts) as FactKey[])
    .filter((key) => columns.some((column) => column.has(key)))
    .map((key) => ({
      key,
      cells: planes.map((plane, i) => ({
        value: columns[i]!.get(key) ?? '—',
        difference: difference(plane, planes[0]!, key, lang),
      })),
    }))
}

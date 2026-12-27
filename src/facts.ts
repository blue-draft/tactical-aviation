import type { Aircraft, ApproximableField } from './data/schema'
import { messages, type FactKey, type Lang } from './messages'

const KMH_TO_MS = 3.6

/** Українською чотиризначні числа пишуть без пробілу: 7070, але 16 055. */
export const formatNumber = (n: number, lang: Lang) =>
  n.toLocaleString(lang, { useGrouping: lang === 'en' || n >= 10_000 })

/** Назва рядка; «захищає небо» пишемо, лише якщо воно годиться для всіх показаних літаків. */
export const factLabel = (key: FactKey, planes: Aircraft[], lang: Lang) =>
  key === 'service' && planes.some((a) => a.neutralService)
    ? messages[lang].neutralServiceTitle
    : messages[lang].facts[key]

/** Рядки таблиці характеристик, готові до показу; порожні поля пропущено. */
export function facts(a: Aircraft, lang: Lang): { key: FactKey; value: string }[] {
  const t = messages[lang]
  const number = (n: number) => formatNumber(n, lang)
  const mark = (field: ApproximableField) => (a.approximate.includes(field) ? '≈' : '')
  const names = (codes: string[]) => codes.map((code) => t.countries[code] ?? code).join(', ')
  const measured = (field: ApproximableField & keyof Aircraft, unit: string) => {
    const value = a[field]
    return typeof value === 'number' ? `${mark(field)}${number(value)} ${unit}` : undefined
  }
  const { m, m2, kg, kmh, ms } = t.units

  const rows: [FactKey, string | undefined][] = [
    ['role', t.roles[a.role].one],
    ['generation', a.generation],
    ['country', names(a.countries)],
    ['manufacturer', a.manufacturer[lang]],
    ['firstFlight', mark('firstFlight') + a.firstFlight],
    ['service', `${mark('service')}${a.service.from}–${a.service.to ?? t.now}`],
    ['operators', names(a.operators)],
    ['ukraine', a.ukraine && `${a.ukraine.from}–${t.now}`],
    ['crew', String(a.crew)],
    ['engines', `${a.engines.count} × ${a.engines.name}, ${t.engineTypes[a.engines.type]}`],
    ['length', measured('length', m)],
    ['lengthWithProbe', measured('lengthWithProbe', m)],
    ['span', measured('span', m)],
    ['spanSwept', measured('spanSwept', m)],
    ['height', measured('height', m)],
    ['wingArea', measured('wingArea', m2)],
    ['emptyMass', measured('emptyMass', kg)],
    ['maxTakeoffMass', measured('maxTakeoffMass', kg)],
    [
      'maxSpeed',
      `${measured('maxSpeed', kmh)} (${number(Math.round(a.maxSpeed / KMH_TO_MS))} ${ms})`,
    ],
  ]
  return rows.flatMap(([key, value]) => (value ? [{ key, value }] : []))
}

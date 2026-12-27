import type { Aircraft, Role } from './data/schema'
import { langs, messages } from './messages'

/** Зводить різні написання до одного: без регістру, діакритики, пробілів і дефісів, тож «F16» знаходить «F-16A». */
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\s\-–—]/g, '')

/** Кожне слово запиту має знайтися в якомусь полі. */
export function matches(fields: string[], query: string): boolean {
  const normalized = fields.map(normalize)
  return query
    .split(/\s+/)
    .map(normalize)
    .every((word) => normalized.some((field) => field.includes(word)))
}

export interface Filters {
  query: string
  /** Порожній список означає всі типи. */
  roles: Role[]
  onlyUkraine: boolean
}

/** Пошук однаково працює обома мовами, хоч би яку вибрано на сторінці. */
export function filterAircraft(list: Aircraft[], { query, roles, onlyUkraine }: Filters): Aircraft[] {
  return list.filter((a) => {
    if (roles.length > 0 && !roles.includes(a.role)) return false
    if (onlyUkraine && !a.ukraine) return false
    const fields = [
      a.name.uk,
      a.name.en,
      ...a.aliases,
      a.manufacturer.uk,
      a.manufacturer.en,
      ...langs.flatMap((lang) => [...a.countries, ...a.operators].map((code) => messages[lang].countries[code] ?? code)),
      String(a.firstFlight),
      String(a.service.from),
      String(a.ukraine?.from ?? ''),
    ]
    return matches(fields, query)
  })
}

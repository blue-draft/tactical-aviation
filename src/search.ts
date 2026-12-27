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

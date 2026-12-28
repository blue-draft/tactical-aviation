import { describe, expect, it } from 'vitest'
import { aircraft } from './data'
import { filterAircraft, matches, type Filters } from './search'

const fields = ['F-16A Fighting Falcon', 'МіГ-29', 'США', '1978']

it('порожній запит підходить усім', () => {
  expect(matches(fields, '')).toBe(true)
  expect(matches(fields, '   ')).toBe(true)
})

it.each(['f16', 'F-16', 'f 16a', 'falcon 1978', 'міг29', 'МІГ-29'])('знаходить за «%s»', (query) => {
  expect(matches(fields, query)).toBe(true)
})

it('не знаходить, якщо одного зі слів немає', () => {
  expect(matches(fields, 'falcon zzz')).toBe(false)
})

describe('фільтри літаків', () => {
  const ids = (change: Partial<Filters>) =>
    filterAircraft(aircraft, { query: '', roles: [], onlyUkraine: false, ...change })
      .map((a) => a.id)
      .sort()

  it('без фільтрів показує всі', () => {
    expect(ids({})).toHaveLength(aircraft.length)
  })

  it.each([
    ['за назвою', 'гріпен', ['jas-39c']],
    ['за кодом НАТО', 'fulcrum', ['mig-29']],
    ['за виробником', 'dassault', ['mirage-2000c', 'mirage-f1c', 'mirage-iiie', 'rafale-c']],
    ['за країною українською', 'швеція', ['jas-39c', 'viggen-ja37']],
    ['за країною англійською', 'france', ['jaguar-s', 'mirage-2000c', 'mirage-f1c', 'mirage-iiie', 'rafale-c', 'yak-3']],
    ['за країною-оператором', 'індія', ['hunter-f6', 'jaguar-s', 'mig-29', 'rafale-c', 'tejas-mk1']],
    ['за роком першого польоту', '1977', ['a-10a', 'mig-29', 'su-27']],
    ['за роком початку служби', '2001', ['f-18e', 'rafale-c', 'tejas-mk1']],
    ['за роком появи в Україні', '2024', ['f-16a']],
    ['за кількома словами', 'сухого 1975', ['su-25']],
    ['нічого', 'zzz', []],
  ])('шукає %s: %s', (_, query, expected) => {
    expect(ids({ query })).toEqual(expected)
  })

  it('фільтрує за одним і кількома типами', () => {
    expect(ids({ roles: ['attack'] })).toEqual(['a-10a', 'av-8b', 'f-105d', 'jaguar-s', 'su-25'])
    expect(ids({ roles: ['attack', 'bomber'] })).toEqual([
      'a-10a',
      'av-8b',
      'f-105d',
      'f-111f',
      'jaguar-s',
      'su-24m',
      'su-25',
      'su-34',
      'tornado-ids',
    ])
  })

  it('«Зараз в Україні» не показує Gripen і Rafale', () => {
    expect(ids({ onlyUkraine: true })).toEqual(['f-16a', 'mig-29', 'mirage-2000c', 'su-24m', 'su-25', 'su-27'])
  })

  it('поєднує пошук і фільтри', () => {
    expect(ids({ query: 'dassault', roles: ['fighter'], onlyUkraine: true })).toEqual(['mirage-2000c'])
  })
})

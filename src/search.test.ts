import { expect, it } from 'vitest'
import { matches } from './search'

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

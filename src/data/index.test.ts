import { expect, it } from 'vitest'
import { aircraft } from './index'

const ids = (list: typeof aircraft) => list.map((a) => a.id).sort()

it('завантажує всі вісім літаків', () => {
  expect(ids(aircraft)).toEqual(['f-16a', 'jas-39c', 'mig-29', 'mirage-2000c', 'rafale-c', 'su-24m', 'su-25', 'su-27'])
})

it('на озброєнні України лише підтверджені типи', () => {
  expect(ids(aircraft.filter((a) => a.ukraine))).toEqual(['f-16a', 'mig-29', 'mirage-2000c', 'su-24m', 'su-25', 'su-27'])
})

it('історія не суперечить рокам у даних', () => {
  for (const a of aircraft) {
    const years = a.history.map((event) => event.year)
    expect(years, a.id).toContain(a.firstFlight)
    expect(years, a.id).toContain(a.service.from)
    if (a.ukraine) expect(years, a.id).toContain(a.ukraine.from)
  }
})

it('чужі креслення лише в основі F-16A і Су-27', () => {
  expect(ids(aircraft.filter((a) => a.drawing.origin === 'adapted'))).toEqual(['f-16a', 'su-27'])
})

import { expect, it } from 'vitest'
import { aircraft, files } from './index'
import { aircraftSchema } from './schema'

const ids = (list: typeof aircraft) => list.map((a) => a.id).sort()

it.each(Object.entries(files))('%s відповідає схемі', (path, raw) => {
  // Рівність: на сторінку потрапляє саме файл, тож схема не може нічого доповнювати.
  expect(aircraftSchema.parse(raw)).toEqual(raw)
  expect(path).toBe(`./aircraft/${raw.id}.json`)
})

it('завантажує всі літаки', () => {
  expect(ids(aircraft)).toEqual([
    'a-10a',
    'a6m2',
    'av-8b',
    'bf-109g',
    'f-104g',
    'f-105d',
    'f-111f',
    'f-14a',
    'f-15c',
    'f-16a',
    'f-18c',
    'f-18e',
    'f-22a',
    'f-2a',
    'f-35a',
    'f-4e',
    'f-5e',
    'f-86f',
    'hunter-f6',
    'j-10c',
    'j-20',
    'jaguar-s',
    'jas-39c',
    'jf-17',
    'kf-21',
    'me-262a',
    'mig-15bis',
    'mig-17f',
    'mig-19s',
    'mig-21bis',
    'mig-23mld',
    'mig-29',
    'mig-31',
    'mirage-2000c',
    'mirage-f1c',
    'mirage-iiie',
    'p-51d',
    'rafale-c',
    'spitfire-mk5b',
    'su-24m',
    'su-25',
    'su-27',
    'su-34',
    'su-35s',
    'su-57',
    'tejas-mk1',
    'tornado-ids',
    'typhoon',
    'viggen-ja37',
    'yak-3',
  ])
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

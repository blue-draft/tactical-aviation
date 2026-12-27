import { expect, it } from 'vitest'
import { compareRows } from './compare'
import { aircraft } from './data'

const pick = (...ids: string[]) => ids.map((id) => aircraft.find((a) => a.id === id)!)
const row = (key: string, ...ids: string[]) =>
  compareRows(pick(...ids), 'uk').find((r) => r.key === key)?.cells.map((c) => c.difference?.replace(/\s/g, ' '))

it('рахує різницю від першого літака', () => {
  expect(row('height', 'f-16a', 'su-27')).toEqual([undefined, '+0,83 м (+16 %)'])
  expect(row('height', 'su-27', 'f-16a')).toEqual([undefined, '−0,83 м (−14 %)'])
})

it('різниця з приблизним числом теж приблизна', () => {
  expect(row('maxTakeoffMass', 'f-16a', 'su-27')![1]).toMatch(/^≈\+12 245 кг/)
})

it('без числа немає й різниці, а рядка без жодного значення немає зовсім', () => {
  expect(row('spanSwept', 'f-16a', 'su-24m')).toEqual([undefined, undefined])
  expect(row('spanSwept', 'f-16a', 'su-27')).toBeUndefined()
  expect(row('role', 'f-16a', 'su-27')).toEqual([undefined, undefined])
})

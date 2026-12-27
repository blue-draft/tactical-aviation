import { describe, expect, it } from 'vitest'
import { aircraft } from './data'
import { facts } from './facts'
import type { Lang } from './messages'

const table = (id: string, lang: Lang) =>
  Object.fromEntries(facts(aircraft.find((a) => a.id === id)!, lang).map(({ key, value }) => [key, value.replace(/\s/g, ' ')]))

describe('характеристики', () => {
  it('пише числа й одиниці мовою сторінки', () => {
    expect(table('f-16a', 'uk')).toMatchObject({ length: '15,02 м', emptyMass: '7070 кг', maxTakeoffMass: '16 055 кг' })
    expect(table('f-16a', 'en')).toMatchObject({ length: '15.02 m', maxTakeoffMass: '16,055 kg', service: '1978–now' })
  })

  it('позначає приблизне й не чіпає решту', () => {
    expect(table('su-27', 'uk')).toMatchObject({ service: '≈1985–досі', maxTakeoffMass: '≈28 300 кг', height: '5,92 м' })
  })

  it('пропускає те, чого немає', () => {
    expect(table('su-24m', 'uk')).toHaveProperty('spanSwept')
    expect(table('su-24m', 'uk')).not.toHaveProperty('generation')
    expect(table('rafale-c', 'uk')).not.toHaveProperty('ukraine')
    expect(table('rafale-c', 'uk')).not.toHaveProperty('spanSwept')
  })
})

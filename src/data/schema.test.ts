import { describe, expect, it } from 'vitest'
import { aircraftSchema } from './schema'

const event = (year: number) => ({ year, text: { uk: 'Подія', en: 'Event' } })

const variant = (name: string, more = {}) => ({ name: { uk: name, en: name }, text: { uk: 'Опис', en: 'Text' }, ...more })

/** Вигаданий літак: перевіряємо правила, а не факти. */
const valid = {
  id: 'test-1a',
  name: { uk: 'Тест-1А', en: 'Test-1A' },
  aliases: ['Example'],
  countries: ['UA'],
  manufacturer: { uk: 'Завод', en: 'Factory' },
  role: 'bomber',
  firstFlight: 1970,
  service: { from: 1975, to: null },
  operators: ['US', 'FR'],
  crew: 2,
  engines: { count: 2, name: 'X-1', type: 'turbojet' },
  length: 20,
  lengthWithProbe: 22,
  span: 17,
  spanSwept: 10,
  height: 6,
  emptyMass: 20000,
  maxTakeoffMass: 40000,
  maxSpeed: 1500,
  description: { uk: 'Опис', en: 'Description' },
  history: [event(1965), event(1970), event(1975)],
  variants: [variant('А', { drawn: true }), variant('Б')],
  ukraine: { from: 1992, source: 'https://example.com/' },
  drawing: { origin: 'own' },
  approximate: ['height'],
  sources: [{ title: 'Example', url: 'https://example.com/' }],
}

const order = {
  variant: 'А',
  count: 1,
  status: 'intent',
  agreed: 2026,
  delivery: { from: 2027, to: 2028 },
  source: 'https://example.com/',
}

const photo = {
  file: 'test-1.jpg',
  width: 960,
  height: 640,
  caption: { uk: 'Фото', en: 'Photo' },
  title: 'Photo.jpg',
  author: 'Author',
  url: 'https://example.com/',
  license: { name: 'CC BY 4.0', url: 'https://example.com/' },
  reviewed: '2026-12-27',
}

const adapted = {
  origin: 'adapted',
  title: 'Drawing.svg',
  author: 'Author',
  url: 'https://example.com/',
  license: { name: 'CC0 1.0', url: 'https://example.com/' },
  reviewed: '2026-12-27',
  changes: { uk: 'Спрощено', en: 'Simplified' },
}

const problems = (change: object) =>
  aircraftSchema.safeParse({ ...valid, photos: [photo], ...change }).error?.issues.map((i) => i.path[0]) ?? []

describe('схема літака', () => {
  it('приймає правильний запис', () => {
    expect(problems({})).toEqual([])
    expect(problems({ drawing: adapted })).toEqual([])
    expect(problems({ ukraineOrders: [order] })).toEqual([])
  })

  it.each([
    ['служба раніше за перший політ', { service: { from: 1969, to: null } }, 'service'],
    ['кінець служби раніше за початок', { service: { from: 1975, to: 1974 }, ukraine: undefined }, 'service'],
    ['на озброєнні після кінця служби', { service: { from: 1975, to: 1990 } }, 'ukraine'],
    ['в Україні раніше, ніж узагалі', { ukraine: { from: 1974, source: 'https://example.com/' } }, 'ukraine'],
    ['Україна серед інших операторів', { operators: ['US', 'UA'] }, 'operators'],
    ['країна-оператор двічі', { operators: ['US', 'US'] }, 'operators'],
    ['події не за роками', { history: [event(1970), event(1965), event(1975)] }, 'history'],
    ['не вказано, що намальовано', { variants: [variant('А'), variant('Б')] }, 'variants'],
    ['поставки раніше за домовленість', { ukraineOrders: [{ ...order, delivery: { from: 2025, to: 2027 } }] }, 'ukraineOrders'],
    ['штанга не додає довжини', { lengthWithProbe: 20 }, 'lengthWithProbe'],
    ['складене крило ширше за розкладене', { spanSwept: 18 }, 'spanSwept'],
    ['висота в сантиметрах', { height: 600 }, 'height'],
    ['порожній важчий за злітну масу', { emptyMass: 50000 }, 'emptyMass'],
    ['приблизне порожнє поле', { approximate: ['wingArea'] }, 'approximate'],
    ['приблизне поле двічі', { approximate: ['height', 'height'] }, 'approximate'],
    ['немає джерел', { sources: [] }, 'sources'],
    ['немає англійської назви', { name: { uk: 'Тест' } }, 'name'],
    ['фото без автора', { photos: [{ ...photo, author: '' }] }, 'photos'],
    ['фото без ліцензії', { photos: [{ ...photo, license: undefined }] }, 'photos'],
    ['адаптація без автора', { drawing: { ...adapted, author: '' } }, 'drawing'],
  ])('відхиляє: %s', (_, change, field) => {
    expect(problems(change)).toEqual([field])
  })

  it('не приймає про Україну нічого, крім року й джерела', () => {
    expect(problems({ ukraine: { from: 1992, source: 'https://example.com/', count: 1 } })).toEqual(['ukraine'])
  })
})

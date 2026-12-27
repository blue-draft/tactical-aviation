import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, expect, it, vi } from 'vitest'
import { aircraft } from '../data'
import { Orders } from './Orders'

afterEach(() => vi.unstubAllGlobals())

const html = (id: string) => {
  vi.stubGlobal('navigator', { languages: ['uk'] })
  return renderToStaticMarkup(<Orders orders={aircraft.find((a) => a.id === id)!.ukraineOrders!} />)
}

it('Gripen: допомога й контракт окремо', () => {
  expect(html('jas-39c')).toContain('16 літаків. Домовленість: 2026, поставки: 2027.')
  expect(html('jas-39c')).toContain('16 літаків. Домовленість: 2026, поставки: 2029–2030.')
  expect(html('jas-39c')).toContain('контракт підписано')
})

it('Rafale не видає за підписаний контракт', () => {
  expect(html('rafale-c')).toContain('контракту ще немає')
  expect(html('rafale-c')).not.toContain('контракт підписано')
})

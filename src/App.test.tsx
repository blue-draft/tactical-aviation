import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, expect, it, vi } from 'vitest'
import { App } from './App'
import { aircraft } from './data'
import { langs, messages } from './messages'

afterEach(() => vi.unstubAllGlobals())

it.each([
  ['uk-UA', 'Тактична авіація'],
  ['en-US', 'Tactical Aviation'],
])('без збереженого вибору бере мову браузера: %s', (language, title) => {
  vi.stubGlobal('navigator', { languages: [language] })
  expect(renderToStaticMarkup(<App />)).toContain(`<h1>${title}</h1>`)
})

it('показує всі літаки з даних', () => {
  vi.stubGlobal('navigator', { languages: ['uk'] })
  const page = renderToStaticMarkup(<App />)
  for (const a of aircraft) expect(page).toContain(`<b>${a.name.uk}</b>`)
  // Вступ можна пропустити.
  expect(page).toContain('href="#atlas"')
  expect(page).toContain('id="atlas"')
})

it('кожна країна має назву обома мовами', () => {
  const codes = aircraft.flatMap((a) => [...a.countries, ...a.operators])
  for (const lang of langs) expect(Object.keys(messages[lang].countries)).toEqual(expect.arrayContaining(codes))
})

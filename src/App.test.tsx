import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, expect, it, vi } from 'vitest'
import { App } from './App'
import { aircraft } from './data'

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
  for (const a of aircraft) expect(page).toContain(`${a.name.uk}: `)
})

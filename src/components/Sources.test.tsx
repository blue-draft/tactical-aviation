import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'
import { aircraft } from '../data'
import { Sources } from './Sources'

it.each(aircraft.map((a) => [a.id, a] as const))('показує джерела й авторство: %s', (_, plane) => {
  vi.stubGlobal('navigator', { languages: ['uk'] })
  const html = renderToStaticMarkup(<Sources plane={plane} />)
  vi.unstubAllGlobals()
  for (const { url } of plane.sources) expect(html).toContain(`href="${url}"`)
  if (plane.ukraine) expect(html).toContain(`href="${plane.ukraine.source}"`)
  if (plane.drawing.origin === 'adapted') {
    expect(html).toContain(plane.drawing.author)
    expect(html).toContain(`href="${plane.drawing.license.url}"`)
  }
})

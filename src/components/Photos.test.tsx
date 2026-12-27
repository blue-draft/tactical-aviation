import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { aircraft } from '../data'
import { Photos } from './Photos'

const files = Object.keys(import.meta.glob('../../public/photos/*')).map((path) => path.split('/').pop())

it('кожен файл у папці має запис із ліцензією, і навпаки', () => {
  expect(aircraft.flatMap((a) => a.photos.map((p) => p.file)).sort()).toEqual(files.sort())
})

it.each(aircraft.map((a) => [a.id, a] as const))('підписує автора й ліцензію: %s', (_, { photos }) => {
  const html = renderToStaticMarkup(<Photos photos={photos} />).replaceAll('&#x27;', "'")
  for (const { author, license, url } of photos) {
    expect(html).toContain(author)
    expect(html).toContain(`href="${license.url}"`)
    expect(html).toContain(`href="${url}"`)
  }
})

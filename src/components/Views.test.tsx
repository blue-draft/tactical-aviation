import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { aircraft } from '../data'
import { models } from '../three/models'
import { Views } from './Views'

it('перемикач на 3D є лише в літаків із моделлю', () => {
  for (const plane of aircraft) {
    const html = renderToStaticMarkup(<Views plane={plane} />)
    expect(html.includes('>3D</button>')).toBe(plane.id in models)
    expect(html).toContain('class="drawing"')
  }
})

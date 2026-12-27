import type { Aircraft } from '../data/schema'
import { drawings } from '../drawings'
import type { View } from '../drawings/drawing'
import { useLang } from '../i18n'
import { Mesh } from './Mesh'
import { Person } from './Person'

/** Межі аркуша в метрах за найбільшим з обраних літаків: однакові межі дають однаковий масштаб. */
function sheet(planes: Aircraft[], view: View) {
  const max = (size: (a: Aircraft) => number) => Math.max(...planes.map(size))
  const probe = max((a) => (a.lengthWithProbe ?? a.length) - a.length)
  const half = Math.ceil(max((a) => a.span) / 2) + 1
  const sky = -Math.ceil(max((a) => a.height)) - 1
  const nose = -Math.ceil(probe) - (view === 'side' ? 3 : 1)
  const tail = Math.ceil(max((a) => a.length)) + 1
  if (view === 'side') return { x0: nose, x1: tail, y0: sky, y1: 1, person: nose + 1 }
  if (view === 'top') return { x0: nose, x1: tail, y0: -half, y1: half }
  return { x0: -half - 2, x1: half, y0: sky, y1: 1, person: -half - 1 }
}

/**
 * Аркуш із сіткою 1 м. `drawn` лежать на одному місці: носом до носа, на видах збоку і спереду на одній землі.
 * Масштаб задають усі `planes`, навіть якщо намальовано лише один.
 */
export function CompareSheet(props: {
  planes: Aircraft[]
  drawn: Aircraft[]
  view: View
  /** Кольорові напівпрозорі силуети замість звичайного креслення. */
  tinted?: boolean
}) {
  const { planes, drawn, view, tinted } = props
  const { lang, t } = useLang()
  const { x0, x1, y0, y1, person } = sheet(planes, view)
  return (
    <svg
      className="drawing compare-sheet"
      viewBox={`${x0} ${y0} ${x1 - x0} ${y1 - y0}`}
      role="img"
      aria-label={`${drawn.map((a) => a.name[lang]).join(', ')}: ${t.views[view]}`}
    >
      <Mesh x0={x0} x1={x1} y0={y0} y1={y1} />
      {person !== undefined && (
        <>
          <path className="ground" d={`M${x0} 0H${x1}`} />
          <Person x={person} y={0} />
        </>
      )}
      {tinted
        ? (['tint-fill', 'tint-line'] as const).map((layer) =>
            drawn.map((a) => (
              <g key={layer + a.id} className={`${layer} tint-${planes.indexOf(a)}`}>
                {drawings[a.id]![view]}
              </g>
            )),
          )
        : drawn.map((a) => <g key={a.id}>{drawings[a.id]![view]}</g>)}
    </svg>
  )
}

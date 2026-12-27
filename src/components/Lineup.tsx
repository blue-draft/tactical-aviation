import { aircraft } from '../data'
import type { Aircraft } from '../data/schema'
import { drawings } from '../drawings'
import { useLang } from '../i18n'
import { Person } from './Person'

/** Розміри кожного ряду в метрах, ті самі, що в .drawing у стилях. Цілі, щоб ряди лягали на сітку. */
const WIDTH = 58
const HEIGHT = 37
const START = 3.5
const GAP = 2.2

/** Подібні за розміром літаки стоять поруч. */
const rows = [
  ['jas-39c', 'mirage-2000c', 'f-16a'],
  ['rafale-c', 'su-25', 'mig-29'],
  ['su-27', 'su-24m'],
].map((ids) => ids.map((id) => aircraft.find((a) => a.id === id)!))

function Row({ planes }: { planes: Aircraft[] }) {
  const { lang, t } = useLang()
  const metres = (a: Aircraft) =>
    (a.approximate.includes('length') ? '≈' : '') + t.metres(a.length)
  let x = START
  return (
    <svg
      className="drawing"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={planes.map((a) => `${a.name[lang]}, ${metres(a)}`).join('; ')}
    >
      <path className="ground" d={`M0 8H${WIDTH}M0 36H${WIDTH}`} />
      <Person x={1.3} y={8} />
      <Person x={1.3} y={36} />
      <text className="small" x="1.3" y="9.1">
        {t.metres(1.8)}
      </text>
      {planes.map((a) => {
        const nose = x + (a.lengthWithProbe ?? a.length) - a.length
        const tail = nose + a.length
        const middle = (nose + tail) / 2
        const { side, top, front } = drawings[a.id]!
        x = tail + GAP
        return (
          <g key={a.id}>
            <g transform={`translate(${nose} 8)`}>{side}</g>
            <g transform={`translate(${nose} 20.1)`}>{top}</g>
            <g transform={`translate(${middle} 36)`}>{front}</g>
            <path className="dim" d={`M${nose} 8.8H${tail}M${nose} 8.5V9.1M${tail} 8.5V9.1`} />
            <text x={middle} y="10.2">
              {a.name[lang]}: {metres(a)}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

/** Усі літаки в одному масштабі: збоку, зверху, спереду. */
export function Lineup() {
  return (
    <div className="lineup-scroll">
      {rows.map((planes) => (
        <Row key={planes[0]!.id} planes={planes} />
      ))}
    </div>
  )
}

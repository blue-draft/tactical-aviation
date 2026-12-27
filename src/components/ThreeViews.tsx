import type { CSSProperties } from 'react'
import type { Aircraft, ApproximableField } from '../data/schema'
import { drawings } from '../drawings'
import { useLang } from '../i18n'
import { Person } from './Person'

const MARGIN = 20

/** Розмірна лінія із засічками; `at` це координата самої лінії. */
function Dimension(props: { from: number; to: number; at: number; vertical?: boolean; label: string }) {
  const { from, to, at, vertical, label } = props
  const tick = 0.3
  return (
    <g>
      <path
        className="dim"
        d={
          vertical
            ? `M${at} ${from}V${to}M${at - tick} ${from}H${at + tick}M${at - tick} ${to}H${at + tick}`
            : `M${from} ${at}H${to}M${from} ${at - tick}V${at + tick}M${to} ${at - tick}V${at + tick}`
        }
      />
      {vertical ? (
        <text className="start" x={at + 0.5} y={(from + to) / 2 + 0.25}>
          {label}
        </text>
      ) : (
        <text x={(from + to) / 2} y={at + 0.95}>
          {label}
        </text>
      )}
    </g>
  )
}

/** Три види з розмірами в метрах: збоку й спереду на одній землі, зверху під видом збоку. */
export function ThreeViews({ plane, scale }: { plane: Aircraft; scale: number }) {
  const { lang, t } = useLang()
  const { side, top, front } = drawings[plane.id]!
  const { length, lengthWithProbe, span, spanSwept, height } = plane
  const size = (field: ApproximableField, value: number) =>
    (plane.approximate.includes(field) ? '≈' : '') + t.metres(value)

  const probe = (lengthWithProbe ?? length) - length
  /** Лінія висоти з підписом стоїть між видами збоку і спереду. */
  const middle = length + 4.8 + span / 2
  /** Вісь виду зверху: нижче від землі та розмірних ліній. */
  const axis = Math.ceil((lengthWithProbe ? 4.6 : 3.2) + span / 2)

  const x0 = Math.floor(-probe - 2.6)
  const x1 = Math.ceil(middle + span / 2 + 1)
  const y0 = Math.floor(-height - 1)
  const y1 = Math.ceil(axis + span / 2 + 1)
  const aspect = (x1 - x0) / (y1 - y0)
  // Сітка виходить за межі креслення, щоб заповнити вікно іншої форми.
  let mesh = ''
  for (let x = x0 - MARGIN; x <= x1 + MARGIN; x++) mesh += `M${x} ${y0 - MARGIN}V${y1 + MARGIN}`
  for (let y = y0 - MARGIN; y <= y1 + MARGIN; y++) mesh += `M${x0 - MARGIN} ${y}H${x1 + MARGIN}`

  return (
    <svg
      className="drawing"
      // За масштабу 100% креслення вміщується у вікно; підписи ростуть повільніше за нього.
      style={
        {
          width: `${scale * 100}%`,
          height: `calc(${scale} * min(var(--frame), 100cqw / ${aspect}))`,
          '--text': `${0.75 / Math.sqrt(scale)}px`,
        } as CSSProperties
      }
      viewBox={`${x0} ${y0} ${x1 - x0} ${y1 - y0}`}
      role="img"
      aria-label={`${plane.name[lang]}: ${t.threeViews}. ${t.sizes(
        size('length', length),
        size('span', span),
        size('height', height),
      )}`}
    >
      <path className="mesh" d={mesh} />
      <path className="ground" d={`M${x0 - MARGIN} 0H${x1 + MARGIN}`} />
      <Person x={-probe - 1.5} y={0} />
      {side}
      <g transform={`translate(${middle} 0)`}>{front}</g>
      <g transform={`translate(0 ${axis})`}>{top}</g>

      <Dimension from={0} to={length} at={1} label={size('length', length)} />
      {lengthWithProbe !== undefined && (
        <Dimension
          from={-probe}
          to={length}
          at={2.5}
          label={`${t.withProbe} ${size('lengthWithProbe', lengthWithProbe)}`}
        />
      )}
      <Dimension vertical from={-height} to={0} at={length + 1.2} label={size('height', height)} />
      <Dimension from={middle - span / 2} to={middle + span / 2} at={1} label={size('span', span)} />
      {spanSwept !== undefined && (
        <Dimension
          vertical
          from={axis - spanSwept / 2}
          to={axis + spanSwept / 2}
          at={length + 1.2}
          label={`${t.swept} ${size('spanSwept', spanSwept)}`}
        />
      )}
    </svg>
  )
}

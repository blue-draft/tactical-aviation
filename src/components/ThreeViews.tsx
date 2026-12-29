import type { CSSProperties } from 'react'
import type { Aircraft, ApproximableField } from '../data/schema'
import { drawings } from '../drawings'
import { useLang } from '../i18n'
import { NARROW, useMedia } from '../media'
import { Mesh } from './Mesh'
import { Person } from './Person'

const MARGIN = 20

/** Розмірна лінія із засічками; `at` це координата самої лінії, `text` висота літер. */
function Dimension(props: {
  from: number
  to: number
  at: number
  vertical?: boolean
  /** Підпис вертикальної лінії під нею, а не праворуч. */
  under?: boolean
  text: number
  label: string
}) {
  const { from, to, at, vertical, under, text, label } = props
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
      {under ? (
        <text className="end" x={at + tick + text * 3} y={to + text * 1.25}>
          {label}
        </text>
      ) : vertical ? (
        <text className="start" x={at + 0.5} y={(from + to) / 2 + text / 3}>
          {label}
        </text>
      ) : (
        <text x={(from + to) / 2} y={at + text * 1.25}>
          {label}
        </text>
      )}
    </g>
  )
}

/**
 * Три види з розмірами в метрах: збоку й спереду на одній землі, зверху під видом збоку.
 * На телефоні всі три один під одним, а підписи більші.
 */
export function ThreeViews({ plane, scale }: { plane: Aircraft; scale: number }) {
  const { lang, t } = useLang()
  const narrow = useMedia(NARROW)
  const { side, top, front } = drawings[plane.id]!
  const { length, lengthWithProbe, span, spanSwept, height } = plane
  const size = (field: ApproximableField, value: number) =>
    (plane.approximate.includes(field) ? '≈' : '') + t.metres(value)

  const probe = (lengthWithProbe ?? length) - length
  // На телефоні малий літак збільшено сильніше, тож літери для нього менші.
  const text = narrow ? Math.min(1.1, length * 0.065) : 0.75
  /** Друга розмірна лінія, довжина зі штангою, під підписом першої. */
  const second = 1 + text * 2
  /** Лінія висоти з підписом стоїть між видами збоку і спереду. */
  const middle = narrow ? length / 2 : length + 4.8 + span / 2
  /** Вісь виду зверху: нижче від землі та розмірних ліній. */
  const axis = Math.ceil((lengthWithProbe ? second : 1) + text * 2.8 + span / 2)
  /** Земля виду спереду. */
  const floor = narrow ? Math.ceil(axis + span / 2 + 1.5 + height) : 0

  const x0 = Math.floor(Math.min(-probe - 2.6, narrow ? middle - span / 2 - 1 : 0))
  const x1 = Math.ceil(narrow ? Math.max(length + 1.7 + text * 3.8, middle + span / 2 + 1) : middle + span / 2 + 1)
  const y0 = Math.floor(-height - 1)
  const y1 = Math.ceil(narrow ? floor + 1 + text * 1.8 : axis + span / 2 + 1)
  const aspect = (x1 - x0) / (y1 - y0)
  // Сітка виходить за межі креслення, щоб заповнити вікно іншої форми.
  const mesh = { x0: x0 - MARGIN, x1: x1 + MARGIN, y0: y0 - MARGIN, y1: y1 + MARGIN }

  return (
    <svg
      className="drawing"
      // За масштабу 100% креслення вміщується у вікно; підписи ростуть повільніше за нього.
      style={
        {
          width: `${scale * 100}%`,
          height: `calc(${scale} * min(var(--frame), 100cqw / ${aspect}))`,
          '--text': `${text / Math.sqrt(scale)}px`,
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
      <Mesh {...mesh} />
      <path className="ground" d={`M${x0 - MARGIN} 0H${x1 + MARGIN}`} />
      {floor > 0 && <path className="ground" d={`M${x0 - MARGIN} ${floor}H${x1 + MARGIN}`} />}
      <Person x={-probe - 1.5} y={0} />
      {side}
      <g transform={`translate(${middle} ${floor})`}>{front}</g>
      <g transform={`translate(0 ${axis})`}>{top}</g>

      <Dimension text={text} from={0} to={length} at={1} label={size('length', length)} />
      {lengthWithProbe !== undefined && (
        <Dimension
          text={text}
          from={-probe}
          to={length}
          at={second}
          label={`${t.withProbe} ${size('lengthWithProbe', lengthWithProbe)}`}
        />
      )}
      <Dimension text={text} vertical from={-height} to={0} at={length + 1.2} label={size('height', height)} />
      <Dimension
        text={text}
        from={middle - span / 2}
        to={middle + span / 2}
        at={floor + 1}
        label={size('span', span)}
      />
      {spanSwept !== undefined && (
        <Dimension
          vertical
          under={narrow}
          text={text}
          from={axis - spanSwept / 2}
          to={axis + spanSwept / 2}
          at={length + 1.2}
          label={`${t.swept} ${size('spanSwept', spanSwept)}`}
        />
      )}
    </svg>
  )
}

import type { CSSProperties } from 'react'
import { aircraft } from '../data'
import type { Aircraft, ApproximableField } from '../data/schema'
import { drawings } from '../drawings'
import { useLang } from '../i18n'
import { Person } from './Person'
import { Tryzub } from './Tryzub'

export interface YearRange {
  from: number
  to: number
}

/** Пікселів на метр; те саме число в `--t` у стилях. */
const PX_PER_M = 12
/** Найменша ширина шкали без полів і місце під підпис, пікселі. */
const MIN_WIDTH = 912
const LABEL_WIDTH = 260
/** Місце перед носом для людини, метри. */
const PERSON_ROOM = 2
/** Висота силуетів за найвищим літаком; не залежить від пошуку. */
const TALL = Math.ceil(Math.max(...aircraft.map((a) => a.height)))
/** Довжина зі штангою й людиною; за найбільшою на телефоні обирається масштаб. */
const widthOf = (a: Aircraft) => (a.lengthWithProbe ?? a.length) + PERSON_ROOM
const LONGEST = Math.ceil(Math.max(...aircraft.map(widthOf)))

function Row(props: { plane: Aircraft; range: YearRange; onSelect: () => void }) {
  const { plane, range, onSelect } = props
  const { lang, t } = useLang()
  const share = (year: number) => (year - range.from) / (range.to - range.from)
  const start = share(plane.firstFlight)
  const lead = (plane.lengthWithProbe ?? plane.length) - plane.length + PERSON_ROOM
  const width = widthOf(plane)
  // Підпис стоїть за хвостом, а якщо праворуч немає місця, то перед носом.
  const labelLeft = start * MIN_WIDTH + plane.length * PX_PER_M + LABEL_WIDTH > MIN_WIDTH
  const names = (codes: string[]) => codes.map((code) => t.countries[code] ?? code).join(', ')
  const mark = (field: ApproximableField) => (plane.approximate.includes(field) ? '≈' : '')

  return (
    <li
      className="plane-row"
      style={
        {
          '--start': start,
          '--service': share(plane.service.from),
          '--end': share(plane.service.to ?? range.to),
          '--lead': lead,
          '--w': width,
          '--high': plane.height,
        } as CSSProperties
      }
    >
      <span className="row-year" aria-hidden="true">
        {mark('firstFlight') + plane.firstFlight}
      </span>
      <button
        type="button"
        className={labelLeft ? 'plane label-left' : 'plane'}
        aria-haspopup="dialog"
        onClick={onSelect}
      >
        <svg className="silhouette" viewBox={`${-lead} ${-plane.height} ${width} ${plane.height}`} aria-hidden="true">
          <Person x={-lead + 0.6} y={0} />
          {drawings[plane.id]!.side}
        </svg>
        <span className="plane-text">
          <b>{plane.name[lang]}</b>
          <span>
            {names(plane.countries)}, {t.roles[plane.role].one}
          </span>
          <span>
            {t.firstFlight(mark('firstFlight') + plane.firstFlight)}
            {', '}
            {(plane.neutralService ? t.neutralService : t.service)(mark('service') + plane.service.from, plane.service.to)}
          </span>
          <span>{t.operators(names(plane.operators))}</span>
          {plane.ukraine && (
            <span className="in-ukraine">
              <Tryzub /> {t.inUkraine(plane.ukraine.from)}
            </span>
          )}
        </span>
      </button>
      <div className="trials" />
      <div className={plane.service.to === null ? 'service ongoing' : 'service'} />
    </li>
  )
}

/**
 * Шкала років: ніс літака стоїть на році першого польоту, а смуга під колесами показує службу.
 * На телефоні стилі кладуть її вертикально: рік ліворуч, літаки один під одним.
 */
export function Timeline(props: {
  planes: Aircraft[]
  range: YearRange
  onSelect: (id: string) => void
}) {
  const { planes, range, onSelect } = props
  const { t } = useLang()
  const decades: number[] = []
  for (let y = Math.ceil(range.from / 10) * 10; y <= range.to; y += 10) decades.push(y)
  const left = (y: number) => `${((y - range.from) / (range.to - range.from)) * 100}%`

  return (
    <div className="timeline-scroll">
      <div className="timeline" style={{ '--tall': TALL, '--longest': LONGEST } as CSSProperties}>
        <div className="axis-years" aria-hidden="true">
          {decades.map((y) => (
            <span key={y} style={{ left: left(y) }}>
              {y}
            </span>
          ))}
        </div>
        <div className="decades" aria-hidden="true">
          {decades.map((y) => (
            <i key={y} style={{ left: left(y) }} />
          ))}
        </div>
        <ul className="plane-rows" aria-label={t.timeline}>
          {planes.map((plane) => (
            <Row key={plane.id} plane={plane} range={range} onSelect={() => onSelect(plane.id)} />
          ))}
        </ul>
      </div>
    </div>
  )
}

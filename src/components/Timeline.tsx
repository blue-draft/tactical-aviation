import type { CSSProperties } from 'react'
import type { Aircraft, ApproximableField } from '../data/schema'
import { drawings } from '../drawings'
import { useLang } from '../i18n'
import { Person } from './Person'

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

function Row({ plane, range, tall }: { plane: Aircraft; range: YearRange; tall: number }) {
  const { lang, t } = useLang()
  const share = (year: number) => (year - range.from) / (range.to - range.from)
  const start = share(plane.firstFlight)
  const lead = (plane.lengthWithProbe ?? plane.length) - plane.length + PERSON_ROOM
  const width = lead + plane.length
  // Підпис стоїть за хвостом, а якщо праворуч немає місця, то перед носом.
  const labelLeft = start * MIN_WIDTH + plane.length * PX_PER_M + LABEL_WIDTH > MIN_WIDTH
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
        } as CSSProperties
      }
    >
      <div className={labelLeft ? 'plane label-left' : 'plane'}>
        <svg className="silhouette" viewBox={`${-lead} ${-tall} ${width} ${tall}`} aria-hidden="true">
          <Person x={-lead + 0.6} y={0} />
          {drawings[plane.id]!.side}
        </svg>
        <div className="plane-text">
          <b>{plane.name[lang]}</b>
          <span>{plane.countries.map((code) => t.countries[code] ?? code).join(', ')}</span>
          <span>
            {t.firstFlight(mark('firstFlight') + plane.firstFlight)}
            {', '}
            {t.service(mark('service') + plane.service.from, plane.service.to)}
          </span>
        </div>
      </div>
      <div className="trials" />
      <div className={plane.service.to === null ? 'service ongoing' : 'service'} />
    </li>
  )
}

/** Шкала років: ніс літака стоїть на році першого польоту, а смуга під колесами показує службу. */
export function Timeline({ planes, range }: { planes: Aircraft[]; range: YearRange }) {
  const { t } = useLang()
  const decades: number[] = []
  for (let y = Math.ceil(range.from / 10) * 10; y <= range.to; y += 10) decades.push(y)
  const left = (y: number) => `${((y - range.from) / (range.to - range.from)) * 100}%`
  const tall = Math.ceil(Math.max(...planes.map((p) => p.height)))

  return (
    <div className="timeline-scroll">
      <div className="timeline" style={{ '--tall': tall } as CSSProperties}>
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
            <Row key={plane.id} plane={plane} range={range} tall={tall} />
          ))}
        </ul>
      </div>
    </div>
  )
}

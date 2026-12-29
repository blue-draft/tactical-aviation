import { useEffect, useLayoutEffect, useRef, type CSSProperties } from 'react'
import { drawings } from '../drawings'
import { formatNumber } from '../facts'
import { useLang } from '../i18n'
import { introPlanes, LAST, poseAt, statAt, statKeys, stopIds, stopYears, yearAt } from '../intro'
import { useMedia } from '../media'
import { Person } from './Person'

/** Вступ: під час прокручування один літак злітає, а наступний сідає на його місце. */
export function Intro({ now, total }: { now: number; total: number }) {
  const { lang, t } = useLang()
  const still = useMedia('(prefers-reduced-motion: reduce)')
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const yearRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDListElement>(null)

  useEffect(() => {
    const section = sectionRef.current!
    const stage = stageRef.current!
    const planes = [...stage.querySelectorAll<HTMLElement>('.intro-plane')]
    const captions = [...stage.querySelectorAll<HTMLElement>('.intro-caption')]
    const stats = [...statsRef.current!.querySelectorAll('span')]
    let frame = 0
    let before = 0
    let shown: number | undefined

    const draw = (p: number) => {
      // Від середини екрана до місця, де за краєм ховається й найдовший літак.
      const travel = (stage.clientWidth + Math.max(...planes.map((plane) => plane.offsetWidth))) / 2 + 24
      let landed = 0
      introPlanes.forEach((_, i) => {
        const { shift, lift, tilt, gear, caption } = poseAt(i, p)
        const { style } = planes[i]!
        style.visibility = Math.abs(shift) < 1 ? 'visible' : 'hidden'
        style.setProperty('--x', `${shift * travel}px`)
        style.setProperty('--lift', String(lift))
        style.setProperty('--tilt', `${tilt}deg`)
        style.setProperty('--gear', String(gear))
        captions[i]!.style.opacity = String(caption)
        landed = Math.max(landed, caption)
      })
      stage.style.setProperty('--landed', String(landed))
      const year = yearAt(p)
      yearRef.current!.textContent = String(year)
      stage.style.setProperty('--passed', String((year - stopYears[0]!) / (now - stopYears[0]!)))
      // Спершу над літаком стоїть назва сайту, рік з'являється, коли вона вже зникла.
      const first = poseAt(0, p)
      stage.style.setProperty('--title', String(first.caption))
      stage.style.setProperty('--year', String(Math.min(1, Math.max(0, -first.shift * 5 - 1.5))))
      statKeys.forEach((key, i) => {
        const { value, approximate } = statAt(key, p)
        stats[i]!.textContent = (approximate ? '≈' : '') + formatNumber(value, lang)
      })
    }

    const target = () => {
      const travel = section.offsetHeight - stage.offsetHeight
      if (still || travel <= 0) return 0
      return Math.min(1, Math.max(0, -section.getBoundingClientRect().top / travel)) * LAST
    }

    // Коліщатко крутить ривками, тож показане плавно наздоганяє прокрутку й тоді спиняється.
    const tick = (time: number) => {
      const goal = target()
      const dt = Math.min(0.1, (time - before) / 1000)
      before = time
      shown = shown === undefined ? goal : shown + (goal - shown) * (1 - Math.exp(-dt * 9))
      if (Math.abs(goal - shown) < 0.001) shown = goal
      draw(shown)
      frame = shown === goal ? 0 : requestAnimationFrame(tick)
    }
    const wake = () => {
      if (frame) return
      before = performance.now()
      frame = requestAnimationFrame(tick)
    }

    draw(target())
    const size = new ResizeObserver(wake)
    size.observe(stage)
    window.addEventListener('scroll', wake, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      size.disconnect()
      window.removeEventListener('scroll', wake)
    }
  }, [still, lang, now])

  // Сторінка з'являється пізніше, ніж браузер шукає ціль посилання, тож #atlas відкриваємо самі.
  useLayoutEffect(() => {
    if (location.hash === '#atlas') document.getElementById('atlas')?.scrollIntoView()
  }, [])

  const place = (year: number) => `${((year - stopYears[0]!) / (now - stopYears[0]!)) * 100}%`
  const units = { maxSpeed: t.units.kmh, maxTakeoffMass: t.units.kg, length: t.units.m }

  return (
    <section ref={sectionRef} className={still ? 'intro still' : 'intro'} aria-label={t.intro.lead}>
      <div ref={stageRef} className="intro-stage">
        <div className="intro-grid" />
        <div className="intro-axis" aria-hidden="true">
          <i />
          {stopYears.map((year) => (
            <span key={year} style={{ top: place(year) }}>
              {year}
            </span>
          ))}
          <span className="end" style={{ top: '100%' }}>
            {now}
          </span>
        </div>
        <div className="intro-title">
          <h1>{t.title}</h1>
          <p>{t.intro.lead}</p>
        </div>
        <div className="intro-year" aria-hidden="true">
          <div ref={yearRef} />
          <span>{t.facts.firstFlight.toLowerCase()}</span>
        </div>
        <div className="intro-ground" aria-hidden="true">
          <svg viewBox="-1 -2 2 2">
            <Person x={0} y={0} />
          </svg>
          {introPlanes.map(({ id, length, span }, i) => (
            <div
              key={id}
              className="intro-plane"
              style={{ '--long': length, '--wide': span, visibility: i ? 'hidden' : 'visible' } as CSSProperties}
            >
              <svg className="side" viewBox={`0 -6 ${length} 6`}>
                {drawings[id]!.side}
              </svg>
              <svg className="top" viewBox={`0 ${-span / 2} ${length} ${span}`}>
                {drawings[id]!.top}
              </svg>
            </div>
          ))}
        </div>
        <div className="intro-below">
          <div className="intro-captions">
            {introPlanes.map((plane, i) => (
              <div key={plane.id} className="intro-caption" style={{ opacity: i ? 0 : 1 }}>
                <h2>{plane.name[lang]}</h2>
                <p>{t.intro.stops[stopIds[i]!]}</p>
                {i === 0 && !still && <p className="intro-hint">{t.intro.hint} ↓</p>}
                {i === LAST && <p className="intro-hint">{t.intro.final(total)} ↓</p>}
              </div>
            ))}
          </div>
          <dl ref={statsRef} className="intro-stats" aria-hidden="true">
            {statKeys.map((key) => (
              <div key={key}>
                <dt>{t.intro.stats[key]}</dt>
                <dd>
                  <span /> {units[key]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

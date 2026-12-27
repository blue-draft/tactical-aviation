import { describe, expect, it } from 'vitest'
import { aircraft } from '../data'
import { bounds } from './bounds'
import { views } from './drawing'
import { drawings } from './index'

/** Допуск у метрах: контури округлено до міліметрів, форму підігнано на око. */
const CLOSE = 0.02
/** F-16A: на вихідному кресленні розмах 9,84 м, у даних 10,0 м з музею. */
const SPAN_TOLERANCE = 0.02

const all = () => true
/** Літак без тонких штанг і без штрихового контуру складеного крила. */
const solid = (className: string) => className !== 'probe' && className !== 'dash'
const swept = (className: string) => className === 'dash'

const near = (actual: number, expected: number, tolerance = CLOSE) =>
  expect(Math.abs(actual - expected), `${actual} замість ${expected}`).toBeLessThanOrEqual(tolerance)

describe('вимірювання контурів', () => {
  it('враховує перетворення, криві й кола', () => {
    const box = bounds(
      <g transform="scale(2 -1) translate(-1 0)">
        <path className="body" d="M1 0H3V1Q2 3 1 1Z" />
        <circle className="tyre" cx="1" cy="0" r=".5" />
        <path className="probe" d="M0 0H1" />
      </g>,
      solid,
    )
    expect(box).toEqual({ minX: -1, maxX: 4, minY: -2, maxY: 0.5 })
  })

  it('не мовчить про невідому команду контуру', () => {
    expect(() => bounds(<path d="M0 0C1 1 2 2 3 3" />, all)).toThrow('Невідома команда')
  })
})

it('креслення є в кожного літака і немає зайвих', () => {
  expect(Object.keys(drawings).sort()).toEqual(aircraft.map((a) => a.id).sort())
})

describe.each(aircraft.map((a) => [a.id, a] as const))('креслення %s', (id, a) => {
  const drawing = drawings[id]!
  const side = bounds(drawing.side, solid)
  const top = bounds(drawing.top, solid)
  const front = bounds(drawing.front, solid)

  it.each(['side', 'top'] as const)('довжина збігається з даними: %s', (view) => {
    const body = bounds(drawing[view], solid)
    const whole = bounds(drawing[view], all)
    near(body.maxX, a.length)
    if (a.lengthWithProbe !== undefined) {
      near(body.minX, 0)
      near(whole.minX, a.length - a.lengthWithProbe)
    } else if (whole.minX < -CLOSE) {
      // Штангу намальовано, але окремої довжини з нею в даних немає.
      near(body.minX, 0)
      expect(whole.minX).toBeGreaterThan(-1)
    } else near(whole.minX, 0)
  })

  it('стоїть на землі й має висоту з даних', () => {
    for (const box of [side, front]) {
      near(box.maxY, 0)
      near(box.minY, -a.height)
    }
  })

  it('розмах збігається з даними, крила симетричні', () => {
    near(top.maxY - top.minY, a.span, a.span * SPAN_TOLERANCE)
    near(front.maxX - front.minX, a.span, a.span * SPAN_TOLERANCE)
    near(top.maxY, -top.minY)
    near(front.maxX, -front.minX)
  })

  it('складене крило показано лише за змінної геометрії', () => {
    const wing = bounds(drawing.top, swept)
    if (a.spanSwept === undefined) expect(wing.maxY).toBe(-Infinity)
    else near(wing.maxY - wing.minY, a.spanSwept)
  })

  it('кожен вид щось містить', () => {
    for (const view of views) expect(bounds(drawing[view], solid).maxX).toBeGreaterThan(0)
  })
})

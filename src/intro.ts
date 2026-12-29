import { aircraft } from './data'

/** Літаки вступу «Від пропелера до п’ятого покоління». */
export const stopIds = ['p-51d', 'f-86f', 'f-4e', 'f-16a', 'f-35a'] as const
export type StopId = (typeof stopIds)[number]

export const introPlanes = stopIds.map((id) => aircraft.find((a) => a.id === id)!)
export const stopYears = introPlanes.map((a) => a.firstFlight)
export const LAST = stopIds.length - 1

const clamp = (t: number) => Math.min(1, Math.max(0, t))
const smooth = (t: number) => clamp(t) ** 2 * (3 - 2 * clamp(t))

/** Місце між зупинками для прокрутки p (0..LAST): біля зупинки літак трохи стоїть. */
export function placeAt(p: number): number {
  const from = Math.min(LAST - 1, Math.max(0, Math.floor(p)))
  return from + smooth((p - from - 0.18) / 0.64)
}

export interface Pose {
  /** 0: на землі посередині, 1: за правим краєм, -1: за лівим. */
  shift: number
  /** Висота над землею, 0..1. */
  lift: number
  /** Ніс угору, градуси. */
  tilt: number
  /** Видимість шасі: у польоті його немає. */
  gear: number
  /** Видимість підпису. */
  caption: number
}

/** Попередній літак злітає ліворуч, а наступний тим часом сідає справа. */
export function poseAt(index: number, p: number): Pose {
  const shift = Math.min(1, Math.max(-1, index - placeAt(p)))
  const away = Math.abs(shift)
  return {
    shift,
    lift: smooth(away),
    tilt: 9 * Math.sin(Math.PI * away),
    gear: 1 - clamp((away - 0.05) * 5),
    caption: 1 - smooth(away / 0.3),
  }
}

const between = (values: number[], p: number) => {
  const place = placeAt(p)
  const from = Math.min(LAST - 1, Math.floor(place))
  return values[from]! + (values[from + 1]! - values[from]!) * (place - from)
}

/** Рік першого польоту; між зупинками проміжний. */
export const yearAt = (p: number) => Math.round(between(stopYears, p))

export const statKeys = ['maxSpeed', 'maxTakeoffMass', 'length'] as const
export type StatKey = (typeof statKeys)[number]

/** Число біля літака: на зупинці точно з даних, між ними перетікає. */
export function statAt(key: StatKey, p: number): { value: number; approximate: boolean } {
  const digits = key === 'length' ? 100 : 1
  return {
    value: Math.round(between(introPlanes.map((a) => a[key]), p) * digits) / digits,
    approximate: introPlanes[Math.round(placeAt(p))]!.approximate.includes(key),
  }
}

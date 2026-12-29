import { expect, test } from 'vitest'
import { introPlanes, LAST, poseAt, statAt, statKeys, stopYears, yearAt } from './intro'

const steps = Array.from({ length: 401 }, (_, i) => (i / 400) * LAST)

test('літаки вступу є в атласі, роки йдуть за зростанням', () => {
  expect(introPlanes.every(Boolean)).toBe(true)
  expect(stopYears).toEqual([1940, 1947, 1958, 1974, 2006])
})

test('на зупинці стоїть лише один літак, на шасі й рівно', () => {
  for (let stop = 0; stop <= LAST; stop++)
    introPlanes.forEach((_, i) => {
      const pose = poseAt(i, stop)
      if (i === stop) {
        expect(Math.abs(pose.shift)).toBe(0)
        expect(pose).toMatchObject({ lift: 0, tilt: 0, gear: 1, caption: 1 })
      } else expect(pose).toMatchObject({ shift: Math.sign(i - stop), gear: 0, caption: 0 })
    })
})

test('літаки летять лише вперед, ліворуч', () => {
  introPlanes.forEach((_, i) => {
    const shifts = steps.map((p) => poseAt(i, p).shift)
    expect(shifts).toEqual([...shifts].sort((a, b) => b - a))
  })
})

test('підписи сусідніх літаків не накладаються', () => {
  for (const p of steps) expect(introPlanes.filter((_, i) => poseAt(i, p).caption > 0).length).toBeLessThan(2)
})

test('роки не йдуть назад, а числа на зупинках точно з даних', () => {
  const years = steps.map(yearAt)
  expect(years).toEqual([...years].sort((a, b) => a - b))
  introPlanes.forEach((plane, stop) => {
    expect(yearAt(stop)).toBe(plane.firstFlight)
    for (const key of statKeys)
      expect(statAt(key, stop)).toEqual({ value: plane[key], approximate: plane.approximate.includes(key) })
  })
})

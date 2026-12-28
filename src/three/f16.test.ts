import * as THREE from 'three'
import { expect, it } from 'vitest'
import { aircraft } from '../data'
import { smooth } from './build'
import { f16Model } from './f16'

const plane = aircraft.find((a) => a.id === 'f-16a')!
const box = new THREE.Box3().setFromObject(f16Model())

it('модель F-16 має розміри з даних', () => {
  // Штанга на носі виходить за 0, як і на кресленні.
  expect(box.max.x).toBeCloseTo(plane.length, 1)
  expect(box.max.y).toBeCloseTo(plane.height, 1)
  expect(Math.abs(box.min.y)).toBeLessThan(0.02)
  expect(Math.abs(box.max.z - box.min.z - plane.span) / plane.span).toBeLessThan(0.02)
  expect(box.max.z + box.min.z).toBeCloseTo(0, 5)
})

it('поверхні дивляться назовні й не мають зіпсованих точок', () => {
  for (const mesh of f16Model().children) {
    if (!(mesh instanceof THREE.Mesh)) continue
    const p = mesh.geometry.toNonIndexed().getAttribute('position')
    const [a, b, c] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]
    let volume = 0
    for (let i = 0; i < p.count; i += 3) {
      volume += a.fromBufferAttribute(p, i).dot(b.fromBufferAttribute(p, i + 1).cross(c.fromBufferAttribute(p, i + 2)))
    }
    expect(volume).toBeGreaterThan(0)
  }
})

it('згладжування проходить через задані точки й не виходить за них', () => {
  const [xs, ys] = [[0, 1, 2, 3], [0, 1, 1, 0]]
  xs.forEach((x, i) => expect(smooth(xs, ys, x)).toBeCloseTo(ys[i]!))
  expect(smooth(xs, ys, 1.5)).toBeCloseTo(1)
})

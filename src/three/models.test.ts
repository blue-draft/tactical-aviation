import * as THREE from 'three'
import { describe, expect, it } from 'vitest'
import { aircraft } from '../data'
import { smooth } from './build'
import { models } from './models'

describe.each(Object.keys(models))('3D-модель %s', (id) => {
  it('має розміри з даних', async () => {
    const plane = aircraft.find((a) => a.id === id)!
    const box = new THREE.Box3().setFromObject((await models[id]!())())
    // Штанга на носі виходить за 0, як і на кресленні.
    expect(box.max.x).toBeCloseTo(plane.length, 1)
    expect(box.max.y).toBeCloseTo(plane.height, 1)
    expect(Math.abs(box.min.y)).toBeLessThan(0.02)
    expect(Math.abs(box.max.z - box.min.z - plane.span) / plane.span).toBeLessThan(0.02)
    expect(box.max.z + box.min.z).toBeCloseTo(0, 5)
  })

  it('поверхні дивляться назовні', async () => {
    const model = (await models[id]!())()
    const [a, b, c] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]
    for (const mesh of model.children) {
      if (!(mesh instanceof THREE.Mesh)) continue
      const p = mesh.geometry.toNonIndexed().getAttribute('position')
      let volume = 0
      for (let i = 0; i < p.count; i += 3)
        volume += a
          .fromBufferAttribute(p, i)
          .dot(b.fromBufferAttribute(p, i + 1).cross(c.fromBufferAttribute(p, i + 2)))
      expect(volume).toBeGreaterThan(0)
    }
  })
})

it('згладжування проходить через задані точки й не виходить за них', () => {
  const [xs, ys] = [[0, 1, 2, 3], [0, 1, 1, 0]]
  xs.forEach((x, i) => expect(smooth(xs, ys, x)).toBeCloseTo(ys[i]!))
  expect(smooth(xs, ys, 1.5)).toBeCloseTo(1)
})

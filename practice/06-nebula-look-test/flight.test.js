import { test, expect } from 'vitest'
import { Vector3, Quaternion } from 'three'
import { steer } from './motion.js'
test('a point converges without continuous rotation', () => {
  const direction = new Vector3(1, 0.25, -1).normalize()
  const q = new Quaternion()
  steer(q, direction, 0.1, 1)
  expect(q.angleTo(new Quaternion())).toBeCloseTo(Math.PI / 30)
  for (let i = 0; i < 200; i++) steer(q, direction, 0.02, 1)
  expect(new Vector3(0, 0, -1).applyQuaternion(q).distanceTo(direction)).toBeLessThan(0.0001)
})

// @vitest-environment jsdom
import { test, expect } from 'vitest'
import { create, floor } from '../game/model.js'
import { load, store } from '../platform/save.js'
import { debug } from './debug.js'
test('developer grants and targeted arrivals respect save validation', () => {
  const g = create()
  g.floors.push(floor(g))
  const el = document.createElement('section')
  debug(el, g, () => store(localStorage, g))
  const q = (s) => el.querySelector(s)
  q('#grant').value = '-1'
  q('#addCoins').click()
  expect(g.coins).toBe(0)
  q('#grant').value = '5000'
  q('#addCoins').click()
  expect(g.coins).toBe(5000000)
  q('#targetFloor').value = '2'
  q('#targetVehicle').value = 'car'
  q('#forceVip').checked = true
  q('#spawn').click()
  expect(g.floors[0].parked).toHaveLength(0)
  expect(g.floors[1].parked[0]).toMatchObject({ id: 'car', vip: true })
  expect(g.stats.vip).toBe(1)
  expect(load(localStorage)).toEqual(g)
  localStorage.clear()
})

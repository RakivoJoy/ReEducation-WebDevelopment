import { test, expect } from 'vitest'
import { owner } from './owner.js'
import { test as check } from 'vitest'
check('visible owner releases before handover', async () => {
  const doc = new EventTarget(),
    log = []
  let tail = Promise.resolve()
  const locks = { request: (k, fn) => (tail = tail.then(fn)) }
  const a = owner(doc, locks, () => {
    log.push('read')
    return () => log.push('save')
  })
  const b = owner(doc, locks, () => {
    log.push('second')
    return () => log.push('end')
  })
  await Promise.resolve()
  expect(log).toEqual(['read'])
  a()
  await new Promise((r) => setTimeout(r, 0))
  doc.hidden = true
  doc.dispatchEvent(new Event('visibilitychange'))
  b()
  expect(log).toEqual(['read', 'save', 'second', 'end'])
})
test('hidden tabs do not start', () => {
  const doc = new EventTarget()
  doc.hidden = true
  owner(doc, null, () => {
    throw Error()
  })()
  expect(doc.hidden).toBe(true)
})

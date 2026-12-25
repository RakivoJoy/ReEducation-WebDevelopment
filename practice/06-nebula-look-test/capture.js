import { action, state, apply, $, g } from './lab.js'
import { canvas, after, flight, camera } from './engine.js'
const tag = 'Drifter\0'
/** Insert a standard PNG text chunk before IEND, including its CRC. */
function embed(bytes, data) {
  const payload = new TextEncoder().encode('tEXt' + tag + JSON.stringify(data))
  const chunk = new Uint8Array(payload.length + 8),
    view = new DataView(chunk.buffer)
  view.setUint32(0, payload.length - 4)
  chunk.set(payload, 4)
  let crc = -1
  for (const x of payload) {
    crc ^= x
    for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0)
  }
  view.setUint32(payload.length + 4, ~crc)
  return new Blob([bytes.slice(0, -12), chunk, bytes.slice(-12)], { type: 'image/png' })
}
let requested = false
action('Save PNG', () => (requested = true))
after.push(() => {
  if (!requested) return
  requested = false
  const data = structuredClone({
    ...state,
    position: flight.position.toArray(),
    rotation: camera.quaternion.toArray(),
    time: flight.time,
    mach: flight.mach,
    bank: flight.bank || 0,
    pitchLag: flight.pitchLag || 0,
  })
  canvas.toBlob(async (blob) => {
    const a = document.createElement('a')
    a.download = 'Nebula-' + g.area.replaceAll(' ', '-') + '-' + g.seed + '-' + Date.now() + '.png'
    a.href = URL.createObjectURL(embed(new Uint8Array(await blob.arrayBuffer()), data))
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 3000)
  })
})
const picker = document.createElement('input')
picker.type = 'file'
picker.accept = 'image/png'
action('Restore PNG', () => picker.click())
picker.onchange = async () => {
  try {
    const buffer = await picker.files[0].arrayBuffer(),
      view = new DataView(buffer)
    for (let i = 8; i + 12 <= buffer.byteLength;) {
      const length = view.getUint32(i)
      if (length < 100000 && length >= tag.length) {
        const text = new TextDecoder().decode(new Uint8Array(buffer, i + 4, length + 4))
        if (text.startsWith('tEXt' + tag)) {
          const data = JSON.parse(text.slice(4 + tag.length))
          if (
            ![...data.position, ...data.rotation, data.time].every(Number.isFinite) ||
            data.position.length !== 3 ||
            data.rotation.length !== 4
          )
            throw Error()
          apply(data)
          flight.position.fromArray(data.position)
          camera.quaternion.fromArray(data.rotation).normalize()
          flight.time = data.time
          for (const k of ['mach', 'bank', 'pitchLag'])
            flight[k] = Number.isFinite(data[k]) ? data[k] : 0
          flight.restored = true
          return
        }
      }
      i += 12 + length
    }
    throw Error()
  } catch {
    $('output').textContent = 'Use a PNG saved by Nebula Drifter.'
  } finally {
    picker.value = ''
  }
}

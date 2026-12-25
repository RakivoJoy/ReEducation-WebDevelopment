import { fleet } from '../game/vehicles.js'
import { arrive, admit } from '../game/traffic.js'
import { record, reward } from '../game/stats.js'

/** Apply explicitly requested development changes to the current local save. */
export function debug(host, g, save) {
  const panel = document.createElement('details')
  panel.className = 'debug'
  panel.innerHTML = `<summary>Developer tools</summary>
<p>Changes affect this local save. Use a private window for experiments.</p>
<label>Coins <input id="grant" type="number" min="1" max="1000000000" value="5000"></label>
<button id="addCoins">Add coins</button>
<label>Floor <input id="targetFloor" type="number" min="1" value="1"></label>
<label>Vehicle <select id="targetVehicle"><option value="">Random</option></select></label>
<label><input id="forceVip" type="checkbox"> Force VIP</label>
<button id="spawn">Force spawn</button><output aria-live="polite"></output>`
  host.append(panel)
  const get = (id) => panel.querySelector('#' + id)
  const result = panel.querySelector('output')
  for (const v of fleet) get('targetVehicle').add(new Option(v.glyph + ' ' + v.name, v.id))
  get('addCoins').onclick = () => {
    const input = get('grant')
    const amount = input.valueAsNumber * 1000
    if (!input.checkValidity() || !Number.isSafeInteger(g.total + amount)) {
      result.value = 'Enter a safe whole coin amount.'
      return
    }
    g.coins += amount
    g.total += amount
    reward(g, () => {})
    save()
    result.value = 'Added ' + input.value + ' coins.'
  }
  get('spawn').onclick = () => {
    const index = get('targetFloor').valueAsNumber - 1
    const f = g.floors[index]
    if (!f) {
      result.value = 'Choose a floor from 1 to ' + g.floors.length + '.'
      return
    }
    if (f.queue.length >= 8) {
      result.value = 'Queue full.'
      return
    }
    const selected = fleet.find((v) => v.id === get('targetVehicle').value)
    const next = f.next
    let visitor
    arrive(g, f, (kind, _, v) => {
      if (selected) Object.assign(v, selected)
      if (get('forceVip').checked) v.vip = true
      visitor = v
      record(g, kind, v)
    })
    f.next = next
    admit(g, f, (kind, _, v) => record(g, kind, v))
    save()
    result.value =
      visitor.name + (visitor.bays ? ' parked' : ' queued') + ' on floor ' + (index + 1) + '.'
  }
}

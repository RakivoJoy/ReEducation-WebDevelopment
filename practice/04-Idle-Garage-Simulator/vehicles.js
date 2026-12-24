const groups = [
  [
    '🚗Car 🚙SUV 🚕Taxi 🚓Police-car 🚔Patrol-car 🚖Cab 🚘Sedan',
    '🛻Pickup 🚑Ambulance 🚐Van 🚌Bus 🚎Trolleybus 🚍Coach 🚒Fire-engine 🚚Truck',
    '🚛Semi',
  ],
  [
    '🛴Scooter 🚲Bicycle 🛵Moped 🏍️Motorcycle 🛺Rickshaw 🛹Skateboard 🛼Skate 🦽Wheelchair 🦼Power-chair',
    '🏎️Racer 🚜Tractor 🚠Cableway 🚡Tramway 🚟Suspension-rail',
  ],
  [
    '🛸UFO 🚁Helicopter 🛶Canoe 🛷Sled',
    '🚀Rocket ✈️Plane 🛩️Light-plane ⛵Sailboat 🚤Speedboat',
    '🚂Locomotive 🚊Tram 🚋Streetcar 🚇Metro 🚆Train 🚈Light-rail 🚄Express 🚅Bullet-train 🚞Mountain-train 🚝Monorail 🛥️Motorboat',
    '🚢Ship 🛳️Cruiser ⛴️Ferry',
  ],
]
const tiers = groups.map((rows, tier) =>
  rows.flatMap((row, i) =>
    row.split(' ').map((item) => {
      const [, glyph, name] = item.match(/^([^a-z]+)(.+)$/i)
      return {
        id: name.toLowerCase(),
        name: name.replaceAll('-', ' '),
        glyph,
        tier,
        size: i + 1,
        rate: i + 1,
      }
    }),
  ),
)
export const fleet = tiers.flat()
import { traffic } from './config.js'
/** Select a tier and then a vehicle using independent rolls. */
export function pick(x, y) {
  const pool =
    tiers[
      x * 100 < 100 - traffic.uncommonPercent - traffic.rarePercent
        ? 0
        : x * 100 < 100 - traffic.rarePercent
          ? 1
          : 2
    ]
  return pool[Math.floor(y * pool.length)]
}

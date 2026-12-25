export const targets = [100, 1000, 10000, 100000, 1000000]
export function record(g, kind, v) {
  const s = g.stats
  if (kind === 'arrival') {
    if (v.vip) s.vip++
    if (v.tier === 2) s.rare++
    if (v.tier === 1) s.uncommon++
  }
  if (kind === 'park') s.admitted++
  if (kind === 'lost') s.lost++
}
export function reward(g, emit) {
  while (targets[g.level] * 1000 <= g.total) emit('milestone', null, { name: targets[g.level++] })
}

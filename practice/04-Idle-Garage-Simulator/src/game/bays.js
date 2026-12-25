export function fit(f, size, prefer = false) {
  let fallback
  // Even and odd indices form separate banks.
  for (let i = 0; i + 2 * (size - 1) < f.capacity; i++) {
    const bays = Array.from({ length: size }, (_, j) => i + 2 * j)
    if (f.parked.some((v) => v.bays.some((b) => bays.includes(b)))) continue
    if (!prefer || bays.some((b) => f.vip.includes(b))) return bays
    fallback ??= bays
  }
  return fallback
}
export function release(f, v) {
  f.parked = f.parked.filter((x) => x !== v)
}

/** Return an observed percentile without mutating input. */
export function percentile(values, p = 0.5) {
  return [...values].sort((a, b) => a - b)[Math.ceil(values.length * p) - 1] ?? null
}
/** Compare three repetitions with the five latest compatible runs. */
export function compare(run, history) {
  const notes = []
  for (const row of run.rows) {
    const previous = history
      .filter((h) => h.version === run.version && h.environment === run.environment)
      .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
      .map((h) => h.rows.find((r) => r.scenario === row.scenario))
      .filter(Boolean)
      .slice(0, 5)
    if (previous.length < 5) {
      notes.push('Insufficient history for ' + row.scenario)
      continue
    }
    for (const [key, values] of Object.entries(row)) {
      if (
        !Array.isArray(values) ||
        values.length < 3 ||
        !previous.every((r) => r[key]?.length >= 3 && r[key].every(Number.isFinite))
      )
        continue
      const base = percentile(previous.map((r) => percentile(r[key])))
      if (
        base > 0 &&
        values.filter((n) =>
          ['throughput', 'fps', 'observedHz'].includes(key) ? n <= base * 0.8 : n >= base * 1.2,
        ).length >= 2
      )
        notes.push('Warning ' + row.scenario + ' ' + key + ' vs ' + base.toFixed(2))
    }
  }
  return notes
}
/** Accept versioned measurements, treating null samples as unavailable. */
export function validReport(r) {
  return (
    r?.version === 1 &&
    typeof r.environment === 'string' &&
    typeof r.revision === 'string' &&
    Number.isFinite(Date.parse(r.date)) &&
    Array.isArray(r.rows) &&
    r.rows.length > 0 &&
    r.rows.every(
      (row) =>
        typeof row?.scenario === 'string' &&
        Array.isArray(row.update) &&
        Object.entries(row).every(
          ([k, v]) =>
            k === 'scenario' ||
            (Array.isArray(v) && v.every((n) => n === null || Number.isFinite(n))),
        ),
    )
  )
}

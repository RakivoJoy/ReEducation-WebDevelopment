export function owner(doc, locks, start) {
  let release,
    revision = 0
  function stop() {
    revision++
    release?.()
    release = null
  }
  function request() {
    stop()
    if (doc.hidden) return
    const ticket = revision
    locks.request('idle-garage', () => {
      if (ticket !== revision || doc.hidden) return
      return new Promise((resolve) => {
        const cleanup = start()
        release = () => {
          try {
            cleanup()
          } finally {
            resolve()
          }
        }
      })
    })
  }
  doc.addEventListener('visibilitychange', request)
  doc.defaultView?.addEventListener('pagehide', stop)
  doc.defaultView?.addEventListener('pageshow', request)
  request()
  return () => {
    stop()
    doc.removeEventListener('visibilitychange', request)
    doc.defaultView?.removeEventListener('pagehide', stop)
    doc.defaultView?.removeEventListener('pageshow', request)
  }
}

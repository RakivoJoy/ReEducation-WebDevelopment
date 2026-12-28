function showPreview(link, defaults) {
  link.querySelector('img').hidden = defaults
  link.querySelector('iframe')?.remove()
  if (!defaults) return

  const frame = link.ownerDocument.createElement('iframe')
  frame.title = link.getAttribute('aria-label')
  frame.src = link.href + '&preview'
  frame.inert = true
  frame.tabIndex = -1
  link.append(frame)
}

export function setupMode(win) {
  const doc = win.document
  const root = doc.documentElement
  const toggle = doc.querySelector('#defaults')
  const hint = doc.querySelector('#mode-hint')
  const query = new URLSearchParams(win.location.search)
  const preview = query.has('preview') && win.self !== win.top
  root.toggleAttribute('data-preview', preview)
  if (preview && win.frameElement) {
    // Measure the content, not the viewport, so a wider preview can shrink again.
    const frame = win.frameElement
    const observer = new win.ResizeObserver(() => {
      frame.style.height = Math.ceil(doc.body.getBoundingClientRect().height + 32) + 'px'
    })
    observer.observe(doc.body)
  }
  const links = doc.querySelectorAll('a[href$=".html"]')
  // Preflight is Tailwind's base layer. Utility classes are design choices.
  const utilities = new Map()
  if (doc.body.hasAttribute('data-tailwind')) {
    for (const el of [
      doc.body,
      ...doc.querySelectorAll('header,header [class],main,main [class]'),
    ]) {
      utilities.set(el, el.className)
    }
  }
  function render() {
    const defaults = toggle.checked
    root.toggleAttribute('data-defaults', defaults)
    hint.textContent = defaults ? hint.dataset.defaultHint : 'Matched design'
    for (const link of links) link.search = defaults ? '?style=defaults' : ''
    for (const [el, classes] of utilities) {
      el.className = defaults ? '' : classes
      if (classes.includes('return-link')) el.classList.add('return-link')
    }
    for (const badge of doc.querySelectorAll('.badge')) {
      badge.classList.toggle(
        badge.classList.contains('open') ? 'text-bg-success' : 'text-bg-secondary',
        defaults,
      )
    }
    for (const link of doc.querySelectorAll('.nav-link[aria-current]'))
      link.classList.toggle('active', defaults)
    for (const link of doc.querySelectorAll('.preview')) showPreview(link, defaults)
  }
  toggle.checked = query.get('style') === 'defaults'
  toggle.addEventListener('change', () => {
    const url = new URL(win.location.href)
    if (toggle.checked) url.searchParams.set('style', 'defaults')
    else url.searchParams.delete('style')
    win.history.replaceState(null, '', url)
    render()
  })
  render()
}
if (typeof window !== 'undefined') setupMode(window)

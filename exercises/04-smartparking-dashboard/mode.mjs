/** Synchronize the checkbox, styles and version links with the page URL. */
export function setupMode(win) {
  const doc = win.document
  const toggle = doc.querySelector('#defaults')
  const plain = doc.querySelector('link[href="plain.css"]')
  const links = doc.querySelectorAll('.comparison a')

  /** Restore the current mode, including after history navigation. */
  function render() {
    const defaults = new URL(win.location.href).searchParams.get('style') === 'defaults'
    toggle.checked = defaults
    doc.documentElement.toggleAttribute('data-defaults', defaults)
    if (plain) plain.disabled = defaults
    for (const link of links) link.search = defaults ? '?style=defaults' : ''
  }

  toggle.addEventListener('change', () => {
    const url = new URL(win.location.href)
    if (toggle.checked) url.searchParams.set('style', 'defaults')
    else url.searchParams.delete('style')
    win.history.replaceState(win.history.state, '', url)
    render()
  })
  render()
  toggle.closest('label').hidden = false
  win.addEventListener('pageshow', render)
}

if (typeof window !== 'undefined') setupMode(window)

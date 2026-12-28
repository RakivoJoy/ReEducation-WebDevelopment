/** Synchronize both presentation controls and version links with the page URL. */
export function setupMode(win) {
  const doc = win.document
  const toggle = doc.querySelector('#defaults')
  const palette = doc.querySelector('#palette')
  const note = doc.querySelector('#palette-note')
  const plain = doc.querySelector('link[href="plain.css"]')
  const links = doc.querySelectorAll('.comparison a')

  /** Restore the current mode, including after history navigation. */
  function render() {
    const params = new URL(win.location.href).searchParams
    const defaults = params.get('style') === 'defaults'
    const midnight = params.get('palette') === 'midnight'
    palette.value = midnight ? 'midnight' : 'classic'
    palette.disabled = defaults
    note.textContent = defaults ? 'Turn off defaults to restore this palette.' : ''
    doc.documentElement.toggleAttribute('data-midnight', midnight && !defaults)
    toggle.checked = defaults
    doc.documentElement.toggleAttribute('data-defaults', defaults)
    if (plain) plain.disabled = defaults
    const choices = new URLSearchParams()
    if (defaults) choices.set('style', 'defaults')
    if (midnight) choices.set('palette', 'midnight')
    for (const link of links) link.search = choices.toString()
  }

  /** Keep the selection in the URL even while defaults mask its colors. */
  function save() {
    const url = new URL(win.location.href)
    if (toggle.checked) url.searchParams.set('style', 'defaults')
    else url.searchParams.delete('style')
    if (palette.value === 'midnight') url.searchParams.set('palette', 'midnight')
    else url.searchParams.delete('palette')
    win.history.replaceState(win.history.state, '', url)
    render()
  }
  toggle.addEventListener('change', save)
  palette.addEventListener('change', save)
  palette.closest('label').hidden = false
  render()
  toggle.closest('label').hidden = false
  win.addEventListener('pageshow', render)
}

if (typeof window !== 'undefined') setupMode(window)

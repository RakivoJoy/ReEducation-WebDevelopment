/** Synchronize the appearance selector and version links with the page URL. */
export function setupMode(win) {
  const doc = win.document
  const select = doc.querySelector('#appearance')
  const plain = doc.querySelector('link[href="plain.css"]')
  const links = doc.querySelectorAll('.comparison a')

  /** Older links can contain both settings. Defaults took precedence there. */
  function render() {
    const params = new URL(win.location.href).searchParams
    const defaults = params.get('style') === 'defaults'
    const midnight = !defaults && params.get('palette') === 'midnight'
    select.value = defaults ? 'defaults' : midnight ? 'midnight' : 'classic'
    doc.documentElement.toggleAttribute('data-midnight', midnight)
    doc.documentElement.toggleAttribute('data-defaults', defaults)
    if (plain) plain.disabled = defaults
    for (const link of links) link.search = queryFor(select.value)
  }

  select.addEventListener('change', () => {
    const url = new URL(win.location.href)
    url.searchParams.delete('style')
    url.searchParams.delete('palette')
    for (const [key, value] of queryFor(select.value)) url.searchParams.set(key, value)
    win.history.replaceState(win.history.state, '', url)
    render()
  })

  render()
  select.closest('label').hidden = false
  win.addEventListener('pageshow', render)
}

/** Classic needs no query parameter. Other choices keep the existing URL format. */
function queryFor(appearance) {
  const params = new URLSearchParams()
  if (appearance === 'defaults') params.set('style', 'defaults')
  if (appearance === 'midnight') params.set('palette', 'midnight')
  return params
}

if (typeof window !== 'undefined') setupMode(window)

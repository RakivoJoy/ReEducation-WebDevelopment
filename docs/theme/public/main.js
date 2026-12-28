// DocFX renders the theme switcher and article outline asynchronously.
export default {
  start() {
    for (const [id, label] of Object.entries({
      autocollapse: 'Main',
      toc: 'Table of contents',
      breadcrumb: 'Breadcrumb',
      affix: 'On this page',
    })) {
      document.getElementById(id)?.setAttribute('aria-label', label)
    }

    // Keep short examples out of the tab order as the viewport changes.
    const scrollRegions = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        if (target.scrollWidth > target.clientWidth) target.tabIndex = 0
        else target.removeAttribute('tabindex')
      }
    })
    document.querySelectorAll('article :is(table, pre, pre > code)').forEach((region) => {
      scrollRegions.observe(region)
    })

    function enhanceNavigation() {
      const toggle = document.querySelector('header a.dropdown-toggle:not([href])')
      const heading = document.querySelector('#affix h5')
      if (heading) heading.setAttribute('aria-level', '2')
      if (!toggle) return
      if (heading || !document.querySelector('#affix')) observer.disconnect()
      if (toggle.getAttribute('role') === 'button') return

      toggle.setAttribute('role', 'button')
      toggle.tabIndex = 0
      toggle.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          toggle.click()
        }
      })
    }
    const observer = new MutationObserver(enhanceNavigation)
    observer.observe(document.body, { childList: true, subtree: true })
    enhanceNavigation()
  },
}

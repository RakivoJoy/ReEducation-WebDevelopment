// DocFX renders the theme switcher and article outline asynchronously.
export default {
  start() {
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

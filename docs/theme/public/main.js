// DocFX renders the theme switcher and article outline asynchronously.
export default {
  start() {
    if (!document.querySelector('.repository-link')) return

    const observer = new MutationObserver(() => {
      const toggle = document.querySelector('header a.dropdown-toggle:not([href])')
      const heading = document.querySelector('#affix h5')
      if (!toggle || !heading) return
      observer.disconnect()

      heading.setAttribute('aria-level', '2')
      toggle.setAttribute('role', 'button')
      toggle.tabIndex = 0
      toggle.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          toggle.click()
        }
      })
    })
    observer.observe(document.body, { childList: true, subtree: true })
  },
}

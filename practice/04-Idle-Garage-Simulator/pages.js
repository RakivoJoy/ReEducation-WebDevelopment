/** Open a secondary page without unmounting the live garage. */
export function pages(root) {
  const garage = root.querySelector('#garage')
  for (const opener of root.querySelectorAll('nav button[aria-controls]')) {
    const page = root.querySelector('#' + opener.getAttribute('aria-controls'))
    opener.onclick = () => {
      garage.hidden = true
      page.hidden = false
      page.querySelector('h2').focus()
    }
    page.querySelector('.back').onclick = () => {
      page.hidden = true
      garage.hidden = false
      opener.focus()
    }
  }
}

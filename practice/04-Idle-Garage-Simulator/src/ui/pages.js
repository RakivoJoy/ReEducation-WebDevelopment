/** Open a secondary page without unmounting the live garage. */
export function pages(root, { reset, preferences = [] } = {}) {
  const find = (id) => root.querySelector('#' + id)
  const confirm = find('confirmation')
  const error = find('settings').querySelector('[role=alert]')
  const inputs = preferences.map(([name, control]) => {
    const label = document.createElement('label')
    const input = document.createElement('input')
    input.type = 'checkbox'
    input.onchange = () => control.click()
    label.append(input, name)
    find('preferences').append(label)
    return () => {
      input.checked = control.getAttribute('aria-pressed') === 'true'
    }
  })
  find('reset').onclick = () => {
    confirm.hidden = false
    find('cancelReset').focus()
  }
  find('cancelReset').onclick = () => {
    confirm.hidden = true
    find('reset').focus()
  }
  find('confirmReset').onclick = () => {
    if (!reset())
      error.textContent =
        'Could not reset. Check browser storage. Your current progress is still active.'
  }
  const garage = root.querySelector('#garage')
  for (const opener of root.querySelectorAll('nav button[aria-controls]')) {
    const page = root.querySelector('#' + opener.getAttribute('aria-controls'))
    opener.onclick = () => {
      inputs.forEach((update) => update())
      opener.parentElement.hidden = true
      garage.hidden = true
      page.hidden = false
      page.querySelector('h2').focus()
    }
    page.querySelector('.back').onclick = () => {
      confirm.hidden = true
      error.textContent = ''
      page.hidden = true
      garage.hidden = false
      opener.parentElement.hidden = false
      opener.focus()
    }
  }
}

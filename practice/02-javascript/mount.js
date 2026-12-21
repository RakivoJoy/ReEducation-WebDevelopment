import { courses } from './courses.js'
import { matches } from './search.js'
import { render } from './render.js'

/** Bind one catalogue and return a cleanup function for its listener. */
export function mount(root) {
  const input = root.querySelector('input')
  const list = root.querySelector('ul')
  const status = root.querySelector('[role=status]')

  function update(field) {
    // The field remembers raw text. Always derive from the complete source.
    const visible = matches(courses, field.value)
    render(list, visible)
    // Keep the live region mounted so changes can be announced.
    status.textContent = visible.length ? '' : 'No courses found'
  }

  // Input covers paste and clearing too. currentTarget owns the listener.
  const edit = (event) => update(event.currentTarget)
  input.addEventListener('input', edit)
  update(input)
  return () => input.removeEventListener('input', edit)
}

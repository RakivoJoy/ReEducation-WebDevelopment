// The HTML uses defer, so the browser has already created the input and cards.
// No imports or server are needed. Try opening index.html directly.
const search = document.querySelector('input')
const cards = document.querySelectorAll('#courses li')
const message = document.querySelector('[role="status"]')

/** Show matching titles and report an empty result without moving focus. */
function filterCourses() {
  // Normalize a copy so the person typing can still see their original text.
  const query = search.value.trim().toLowerCase()
  let count = 0

  // Keep the full set of cards. Hidden items can match the next edit.
  for (const card of cards) {
    const title = card.querySelector('h3').textContent.toLowerCase()
    const matches = title.includes(query)
    card.hidden = !matches
    if (matches) count++
  }

  message.textContent = count === 0 ? 'No courses found' : ''
}

// Pass the function itself for future edits, including paste and clear.
// Call it once now in case the browser restored a previous search.
search.addEventListener('input', filterCourses)
filterCourses()

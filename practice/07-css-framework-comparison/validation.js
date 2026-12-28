const form = document.querySelector('form')
const output = form.querySelector('output')
const hint = output.textContent
form.addEventListener('submit', (event) => {
  event.preventDefault()
  output.textContent = 'Valid email format. Nothing was sent.'
})
form.addEventListener('input', () => {
  output.textContent = hint
})

/** Build a detached item. The caller chooses when to attach it. */
export function card({ title, summary }) {
  const item = document.createElement('li')
  const article = document.createElement('article')
  const heading = document.createElement('h3')
  const description = document.createElement('p')
  // Treat markup-like titles as text, never as HTML instructions.
  heading.textContent = title
  description.textContent = summary
  article.append(heading, description)
  item.append(article)
  return item
}

import { card } from './card.js'

/** Replace only results so navigation and input focus survive edits. */
export function render(list, courses) {
  list.replaceChildren(...courses.map(card))
}

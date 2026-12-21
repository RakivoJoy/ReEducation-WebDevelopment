/** Trim only the edges so internal spaces still matter.
 * @param {string} query Raw field value.
 * @returns {string} A lowercase search key.
 */
export function normalize(query) {
  return query.trim().toLowerCase()
}

/** Select titles in source order. Blank input restores every course.
 * @param {typeof import('./courses.js').courses} courses Full collection.
 * @param {string} query Raw field value.
 */
export function matches(courses, query) {
  const key = normalize(query)
  // Unlike LINQ Where, filter builds the result immediately.
  return courses.filter(({ title }) => title.toLowerCase().includes(key))
}

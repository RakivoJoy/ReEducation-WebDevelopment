import type { Course } from './courses'

/** Return title matches in source order. Blank input restores all courses. */
export function matches(courses: readonly Course[], query: string) {
  const key = query.trim().toLowerCase()
  return courses.filter((course) => course.title.toLowerCase().includes(key))
}

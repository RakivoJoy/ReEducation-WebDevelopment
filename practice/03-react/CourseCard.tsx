import type { Course } from './courses'

/** Present one course without changing the value supplied by the parent. */
export function CourseCard({ course }: { course: Course }) {
  // JSX string expressions produce text, just like textContent in the DOM version.
  return (
    <article>
      <h3>{course.title}</h3>
      <p>{course.summary}</p>
    </article>
  )
}

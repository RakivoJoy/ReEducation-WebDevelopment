import type { Course } from './courses'
import { CourseCard } from './CourseCard'

/** Display the supplied subset in its original order. */
export function CourseList({ courses }: { courses: readonly Course[] }) {
  // Keys identify siblings across edits. Unlike a prop, key isn't passed to CourseCard.
  return (
    <ul>
      {courses.map((course) => (
        <li key={course.id}>
          <CourseCard course={course} />
        </li>
      ))}
    </ul>
  )
}

import { useState } from 'react'
import type { Course } from './courses'
import { matches } from './search'
import { CourseFilter } from './CourseFilter'
import { CourseList } from './CourseList'

/** Own the query while the parent supplies the current catalogue. */
export function CoursePage({ courses }: { courses: readonly Course[] }) {
  // Call hooks in the same order each render. A setter schedules a new
  // snapshot. It cannot change the query captured by this render.
  const [query, setQuery] = useState('')
  // Changes to either input recompute the list. No external system needs an effect.
  const visible = matches(courses, query)
  return (
    <>
      <a className="skip" href="#courses">
        Skip to courses
      </a>
      <main>
        <header>
          <div>
            <small>Frontend / Field notes</small>
            <h1>Course catalogue</h1>
          </div>
          <p>
            I spent years thinking in C++ and C#. Now I’m learning web development by building the
            same tiny catalogue three times. My favourite bug so far made a course disappear forever
            after one search. I’m interested in AI Product Engineering, especially tools that let
            people inspect a suggestion, challenge it and undo it with one click.
          </p>
        </header>
        <section id="courses" tabIndex={-1} aria-labelledby="heading">
          <h2 id="heading">Courses</h2>
          {/* Pass the setter itself so the child can report the next edit. */}
          <CourseFilter query={query} onQueryChange={setQuery} />
          {/* A ternary avoids displaying a numeric zero in JSX. */}
          <p role="status">{visible.length === 0 ? 'No courses found' : ''}</p>
          <CourseList courses={visible} />
        </section>
      </main>
    </>
  )
}

type FilterProps = {
  query: string
  /** Receive raw edits, including spaces, before matching. */
  onQueryChange: (value: string) => void
}

/** Report edits to the parent, which controls the displayed value. */
export function CourseFilter({ query, onQueryChange }: FilterProps) {
  // The value/callback pair makes both directions of Blazor-style binding explicit.
  // JSX infers the input event type, so currentTarget is the input itself.
  return (
    <label>
      Filter courses
      <input
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.currentTarget.value)}
      />
    </label>
  )
}

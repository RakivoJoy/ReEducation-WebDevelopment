# Comparing the course catalogues

## 1. HTML and CSS

Open `practice/01-html-css/index.html` directly. Read the heading and list in source order. The browser builds a document tree and calculates styles before it knows where each card fits. Vitest reads the real file with jsdom. Its role queries can detect a missing heading but cannot measure wrapping or visible focus. Adding a fourth course means editing markup.

```mermaid
flowchart LR
  H["HTML"] --> D["Document tree"]
  C["CSS"] --> S["Computed styles"]
  D --> S
  S --> L["Layout"]
  L --> P["Paint cards"]
```

## 2. JavaScript

The module entry mounts once. The field stores the raw query. A pure function filters the original array on every edit. Like a LINQ predicate, the callback describes a match. JavaScript's filter creates an array immediately. Adding a course now changes data in courses.js. The renderer must explicitly replace old nodes and update the status. Keeping the input outside that list protects focus.

The empty case and recovery follow the same route. Unit tests isolate the predicate and DOM tests exercise the connection.

```mermaid
sequenceDiagram
  actor User
  participant Field
  participant Handler as update
  participant Search as matches
  participant View as render
  User->>Field: Type xyz
  Field->>Handler: input
  Handler->>Search: Full data and query
  Search-->>Handler: Empty array
  Handler->>View: Replace cards with none
  Handler->>Handler: Set status text
  User->>Field: Clear
  Field->>Handler: input
  Handler->>Search: Full data and blank query
  Search-->>Handler: Three courses
  Handler->>View: Replace cards
  Handler->>Handler: Clear status
```
